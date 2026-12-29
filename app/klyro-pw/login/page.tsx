
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const supabase = createClient();

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) throw error;

      if (!data.user) {
        throw new Error("Unable to verify your account. Please try again.");
      }

      // Check whether this account is an administrator.
      const { data: admin, error: adminError } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", data.user.id)
        .maybeSingle();

      if (adminError) {
        throw new Error(
          "Login succeeded, but administrator access could not be checked. Please try again."
        );
      }

      if (admin) {
        router.replace("/klyro-pw/admin");
      } else {
        router.replace("/klyro-pw/dashboard");
      }

      router.refresh();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to sign in. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f5f5f0] px-4 py-12 text-[#252b30]">
      <div className="mx-auto max-w-md">
        <Link href="/klyro-pw" className="mb-8 block text-center">
          <span className="text-2xl font-black text-[#102c24]">
            KLYRO<span className="text-[#d6ad60]"> PW</span>
          </span>
          <span className="mt-1 block text-xs font-semibold uppercase tracking-widest text-slate-500">
            Research. Learn. Excel.
          </span>
        </Link>

        <section className="rounded-3xl border border-[#e6e3d8] bg-white p-7 shadow-sm sm:p-9">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-[#9a7535]">
            Student & Administrator Portal
          </p>

          <h1 className="text-3xl font-black text-[#102c24]">
            Welcome back
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Sign in to continue to your KLYRO PW account.
          </p>

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Email address
              </label>
              <input
                required
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-[#9a7535]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Password
              </label>
              <input
                required
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-[#9a7535]"
              />
            </div>

            {message && (
              <p
                role="alert"
                className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#102c24] px-5 py-3.5 font-bold text-white transition hover:bg-[#1b4538] disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-slate-500">
            Don't have an account?{" "}
            <Link
              href="/klyro-pw/register"
              className="font-bold text-[#9a7535] hover:underline"
            >
              Register here
            </Link>
          </p>
        </section>

        <p className="mt-6 text-center text-xs text-slate-400">
          KLYRO PW is part of KLYRO Digital Studio.
        </p>
      </div>
    </main>
  );
}
