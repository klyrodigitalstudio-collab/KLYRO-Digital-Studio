
"use client";

import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Your passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
          },
          emailRedirectTo: `${window.location.origin}/klyro-pw/login`,
        },
      });

      if (error) throw error;

      setMessage(
        "Registration successful! Please check your email for the verification link."
      );
      setPassword("");
      setConfirmPassword("");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Registration failed. Please try again."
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
            Student portal
          </p>

          <h1 className="text-3xl font-black text-[#102c24]">
            Create your account
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Join KLYRO PW and manage your academic research journey.
          </p>

          <form onSubmit={handleRegister} className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Full name
              </label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                autoComplete="name"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-[#9a7535]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Email address
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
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
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
                autoComplete="new-password"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-[#9a7535]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Confirm password
              </label>
              <input
                required
                type="password"
                minLength={8}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Enter your password again"
                autoComplete="new-password"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-[#9a7535]"
              />
            </div>

            {message && (
              <p
                role="status"
                className="rounded-xl bg-[#f5f5f0] p-3 text-sm text-[#102c24]"
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#102c24] px-5 py-3.5 font-bold text-white transition hover:bg-[#1b4538] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-slate-500">
            Already registered?{" "}
            <Link
              href="/klyro-pw/login"
              className="font-bold text-[#9a7535] hover:underline"
            >
              Sign in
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
