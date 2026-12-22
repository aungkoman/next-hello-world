import NextAuth, { type DefaultSession } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { compare, truncates } from "bcryptjs";
import { redirect } from "next/navigation";
import { z } from "zod";
import { cache } from "react";
import { prisma } from "./db";

declare module "next-auth" {
  interface Session {
    user: { id: string; version: number } & DefaultSession["user"];
  }
}

// Bound both login attempts per email and memory used by this per-process limiter.
// Apply an additional per-IP limit at the public reverse proxy.
const attempts = new Map<string, { count: number; until: number }>();
function allowed(email: string) {
  const now = Date.now();
  const entry = attempts.get(email);
  if (entry && entry.until > now) return ++entry.count <= 8;
  if (attempts.size >= 2000) {
    for (const [key, value] of attempts) if (value.until <= now) attempts.delete(key);
    if (attempts.size >= 2000) return false;
  }
  attempts.set(email, { count: 1, until: now + 60_000 });
  return true;
}

export const { auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt", maxAge: 8 * 3600 },
  pages: { signIn: "/admin/login" },
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      async authorize(input) {
        const parsed = z
          .object({
            email: z.string().trim().toLowerCase().max(254).pipe(z.email()),
            password: z
              .string()
              .min(1)
              .max(72)
              .refine((value) => !truncates(value)),
          })
          .safeParse(input);
        if (!parsed.success || !allowed(parsed.data.email)) return null;
        const { email, password } = parsed.data;
        const user = await prisma.user.findUnique({ where: { email } });
        const match = await compare(
          password,
          user?.passwordHash ?? "$2b$12$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy",
        );
        if (!match || !user?.active) return null;
        attempts.delete(email);
        return { id: String(user.id), version: user.sessionVersion };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user && "version" in user) token.version = user.version;
      return token;
    },
    session({ session, token }) {
      session.user.id = token.sub!;
      session.user.version = token.version as number;
      return session;
    },
  },
});

export const currentUser = cache(async () => {
  const session = await auth();
  if (!session?.user?.id || !Number.isInteger(session.user.version)) return null;
  return prisma.user.findFirst({
    where: { id: Number(session.user.id), sessionVersion: session.user.version, active: true },
    select: { id: true, name: true, email: true, role: true },
  });
});

export async function requireUser(role?: "ADMIN") {
  const user = await currentUser();
  if (!user) redirect("/admin/login");
  if (role && user.role !== role) redirect("/admin");
  return user;
}

export async function logout() {
  "use server";
  await signOut({ redirect: false });
  redirect("/admin/login");
}
