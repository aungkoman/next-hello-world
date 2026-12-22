import { hash, truncates } from "bcryptjs";
import { z } from "zod";
import { prisma } from "../lib/db";
import { seedMenu } from "./demo";

async function main() {
  const email = z.email().max(254).parse(process.env.ADMIN_EMAIL?.trim().toLowerCase());
  const password = process.env.ADMIN_PASSWORD;
  if (!password || password.length < 12 || truncates(password)) {
    throw Error("Provide ADMIN_PASSWORD of at least 12 characters and at most 72 bytes");
  }
  await prisma.user.upsert({
    where: { email },
    update: {},
    create: { name: "Menu Admin", role: "ADMIN", email, passwordHash: await hash(password, 12) },
  });
  await prisma.settings.upsert({ where: { id: 1 }, create: { id: 1 }, update: {} });
  if (process.argv.includes("--demo")) await prisma.$transaction(seedMenu);
  console.log("Seed complete. Existing accounts and menu entries are never overwritten.");
}
main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
