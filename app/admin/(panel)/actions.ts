"use server";

import { randomUUID } from "node:crypto";
import { hash } from "bcryptjs";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { upload } from "@/lib/upload";

const id = z.coerce.number().int().positive().max(2147483647);
const record = { id: id.optional() };
const title = z.string().trim().min(1, "Enter a name or title.").max(120);
const translation = z.string().trim().max(120);
const nameFields = { name: title, nameMy: translation };
const position = z.coerce.number().int().min(0).max(99999);
const price = z.coerce.number().int().min(1, "Enter a positive price.").max(999999999);
const checked = z
  .literal("on")
  .optional()
  .transform((value) => value === "on");
const description = z.string().trim().max(2000);

class Invalid extends Error {}

async function image(data: FormData) {
  const file = data.get("image");
  if (!(file instanceof File) || !file.size) return;
  if (file.size > 5 * 1024 * 1024) throw new Invalid("Choose an image up to 5 MB.");
  try {
    return await upload(file);
  } catch {
    throw new Invalid("Could not upload that image. Check the file and try again.");
  }
}

async function write(operation: () => Promise<void>) {
  try {
    await operation();
  } catch (error) {
    if (error instanceof Invalid) return { error: error.message };
    if (error instanceof z.ZodError) {
      const problem = error.issues[0];
      return { error: [problem.path.join("."), problem.message].filter(Boolean).join(" — ") };
    }
    if (error && typeof error === "object" && "code" in error) {
      if (error.code === "P2002") return { error: "This entry already exists." };
      if (error.code === "P2003") return { error: "Check the linked records and try again." };
      if (error.code === "P2025") return { error: "This record no longer exists. Refresh the page." };
    }
    return { error: "Could not save changes. Please try again." };
  }
  revalidatePath("/", "layout");
  return {};
}

export async function saveCategory(data: FormData) {
  await requireUser();
  return write(async () => {
    const { id, ...fields } = z
      .object({
        ...record,
        ...nameFields,
        sortOrder: position,
      })
      .parse(Object.fromEntries(data));
    if (id) await prisma.category.update({ where: { id }, data: fields });
    else await prisma.category.create({ data: fields });
  });
}

export async function removeCategory(data: FormData) {
  await requireUser();
  return write(async () => {
    const key = id.parse(data.get("id"));
    if (await prisma.product.count({ where: { categoryId: key } })) {
      throw new Invalid("Move the products to another category before deleting this one.");
    }
    await prisma.category.delete({ where: { id: key } });
  });
}

const variant = z.object({
  size: z.string().trim().min(1, "Enter a size.").max(50),
  crust: z.string().trim().max(50),
  price,
});

export async function saveProduct(data: FormData) {
  await requireUser();
  return write(async () => {
    const { id: key, ...fields } = z
      .object({
        ...record,
        ...nameFields,
        description,
        descriptionMy: description,
        categoryId: id,
        sortOrder: position,
        published: checked,
        available: checked,
        bestSeller: checked,
        isNew: checked,
        spicy: checked,
      })
      .parse(Object.fromEntries(data));

    const crusts = data.getAll("crust");
    const amounts = data.getAll("amount");
    const rows = data.getAll("size").map((size, i) => ({ size, crust: crusts[i], price: amounts[i] }));
    const variants = z.array(variant).max(50).parse(rows);
    const unique = new Set(variants.map((v) => JSON.stringify([v.size, v.crust]).toLowerCase()));
    if (unique.size < variants.length) throw new Invalid("Each size and crust combination must be unique.");
    const values = {
      ...fields,
      price: variants.length ? Math.min(...variants.map((v) => v.price)) : price.parse(data.get("price")),
      image: (await image(data)) ?? (data.has("clearImage") ? null : undefined),
    };
    if (key) {
      await prisma.product.update({
        where: { id: key },
        data: { ...values, variants: { deleteMany: {}, create: variants } },
      });
    } else {
      const tag = fields.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      const slug = `${tag || "item"}-${randomUUID().slice(0, 8)}`;
      await prisma.product.create({ data: { ...values, slug, variants: { create: variants } } });
    }
  });
}

export async function removeProduct(data: FormData) {
  await requireUser();
  return write(async () => {
    const productId = id.parse(data.get("id"));
    // ON DELETE SET NULL would otherwise turn a draft's hidden banner into a live, unlinked one.
    await prisma.$transaction([
      prisma.banner.updateMany({ where: { productId }, data: { active: false } }),
      prisma.product.delete({ where: { id: productId } }),
    ]);
  });
}

export async function setAvailability(data: FormData) {
  await requireUser();
  return write(async () => {
    await prisma.product.update({
      where: { id: id.parse(data.get("id")) },
      data: { available: z.enum(["true", "false"]).parse(data.get("available")) === "true" },
    });
  });
}

export async function saveBanner(data: FormData) {
  await requireUser();
  return write(async () => {
    const { id: key, ...fields } = z
      .object({
        ...record,
        title,
        titleMy: translation,
        subtitle: translation,
        subtitleMy: translation,
        productId: z.union([z.literal("").transform(() => null), id]),
        sortOrder: position,
        active: checked,
      })
      .parse(Object.fromEntries(data));
    const src = await image(data);
    if (key) await prisma.banner.update({ where: { id: key }, data: { ...fields, image: src } });
    else {
      if (!src) throw new Invalid("Upload a banner image.");
      await prisma.banner.create({ data: { ...fields, image: src } });
    }
  });
}

export async function removeBanner(data: FormData) {
  await requireUser();
  return write(async () => {
    await prisma.banner.delete({ where: { id: id.parse(data.get("id")) } });
  });
}

// Parse the wall clock as Myanmar time, regardless of the server's time zone.
const schedule = z.union([
  z.literal("").transform(() => null),
  z.iso.datetime({ local: true, precision: -1 }).transform((value) => new Date(value + ":00+06:30")),
]);

export async function savePromotion(data: FormData) {
  await requireUser();
  return write(async () => {
    const { id: key, ...fields } = z
      .object({
        ...record,
        title,
        titleMy: translation,
        productId: id,
        active: checked,
        percent: z.coerce.number().int().min(1).max(99),
        startsAt: schedule,
        endsAt: schedule,
      })
      .parse(Object.fromEntries(data));
    if (fields.startsAt && fields.endsAt && fields.startsAt >= fields.endsAt) {
      throw new Invalid("The end must be later than the start.");
    }
    const existing = await prisma.promotion.findUnique({ where: { productId: fields.productId } });
    if (existing && existing.id !== key) {
      throw new Invalid("This item has a promotion. Edit or remove that promotion first.");
    }
    if (key) await prisma.promotion.update({ where: { id: key }, data: fields });
    else await prisma.promotion.create({ data: fields });
  });
}

export async function removePromotion(data: FormData) {
  await requireUser();
  return write(async () => {
    await prisma.promotion.delete({ where: { id: id.parse(data.get("id")) } });
  });
}

export async function saveSettings(data: FormData) {
  await requireUser("ADMIN");
  return write(async () => {
    const name = title.parse(data.get("name"));
    const logo = (await image(data)) ?? (data.has("clearImage") ? null : undefined);
    await prisma.settings.upsert({
      where: { id: 1 },
      create: { id: 1, name, logo },
      update: { name, logo },
    });
  });
}

export async function saveUser(data: FormData) {
  const actor = await requireUser("ADMIN");
  return write(async () => {
    const { id, password, ...fields } = z
      .object({
        ...record,
        name: title,
        email: z.string().trim().toLowerCase().pipe(z.email().max(254)),
        role: z.enum(["ADMIN", "EDITOR"]),
        active: checked,
        password: z.string(),
      })
      .parse(Object.fromEntries(data));
    if (id === actor.id && (fields.role !== "ADMIN" || !fields.active)) {
      throw new Invalid("You cannot disable or demote your own account.");
    }
    if ((!id || password) && (password.length < 12 || Buffer.byteLength(password) > 72)) {
      throw new Invalid("Use a password of at least 12 characters and at most 72 bytes.");
    }
    if (id) {
      await prisma.user.update({
        where: { id },
        data: {
          ...fields,
          ...(password ? { passwordHash: await hash(password, 12) } : {}),
          ...(password || !fields.active ? { sessionVersion: { increment: 1 } } : {}),
        },
      });
    } else {
      await prisma.user.create({ data: { ...fields, passwordHash: await hash(password, 12) } });
    }
  });
}

export async function removeUser(data: FormData) {
  const actor = await requireUser("ADMIN");
  return write(async () => {
    const key = id.parse(data.get("id"));
    if (key === actor.id) throw new Invalid("You cannot delete your own account.");
    await prisma.user.delete({ where: { id: key } });
  });
}
