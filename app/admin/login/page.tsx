import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import { ArrowRight, Pizza, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { currentUser, signIn } from "@/lib/auth";
import { Submit } from "./submit";

async function login(data: FormData) {
  "use server";
  try {
    await signIn("credentials", {
      email: data.get("email"),
      password: data.get("password"),
      redirect: false,
    });
  } catch (e) {
    if (!(e instanceof AuthError)) throw e;
    redirect("/admin/login?error=1");
  }
  redirect("/admin");
}

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await currentUser()) redirect("/admin");
  const { error } = await searchParams;
  return (
    <main className="min-h-dvh bg-[#f6f7f3] flex items-center justify-center p-5">
      <div className="max-w-[430px] w-full">
        <form
          action={login}
          className="bg-white rounded-3xl shadow-sm border border-black/5 p-7 sm:p-10 space-y-5"
        >
          <div className="bg-[#076340] w-fit rounded-2xl p-3 text-white">
            <Pizza size={30} />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Staff sign in</h1>
            <p className="text-[#67736c] mt-2">Manage your restaurant menu</p>
          </div>
          <label className="block text-sm font-semibold">
            Email
            <input
              className="mt-1 w-full p-3 rounded-xl border border-[#ccd4ce] font-normal text-base"
              autoComplete="username"
              type="email"
              name="email"
              required
              maxLength={254}
            />
          </label>
          <label className="block text-sm font-semibold">
            Password
            <input
              className="mt-1 w-full p-3 rounded-xl border border-[#ccd4ce] font-normal text-base"
              autoComplete="current-password"
              type="password"
              name="password"
              required
              maxLength={72}
            />
          </label>
          {error && (
            <p role="alert" className="text-sm text-red-800">
              Sign in failed. Check your details or wait a minute and try again.
            </p>
          )}
          <Submit>
            Sign in <ArrowRight size={18} />
          </Submit>
        </form>
        <Link
          className="flex justify-center items-center gap-2 text-sm mt-6 text-[#076340] font-semibold"
          href="/menu"
        >
          <ArrowLeft size={16} />
          Back to menu
        </Link>
      </div>
    </main>
  );
}
