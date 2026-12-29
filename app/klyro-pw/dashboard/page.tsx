
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function StudentDashboard() {
  const router = useRouter();
  const [name, setName] = useState("Student");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    async function loadStudent() {
      const supabase = createClient();
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error || !user) {
        router.replace("/klyro-pw/login");
        return;
      }

      setEmail(user.email ?? "");
      setName(user.user_metadata?.full_name || "Student");
      setLoading(false);
    }

    loadStudent();
  }, [router]);

  async function handleLogout() {
    setLoggingOut(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signOut();

    if (error) {
      setLoggingOut(false);
      alert("Unable to sign out. Please try again.");
      return;
    }

    router.replace("/klyro-pw/login");
    router.refresh();
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f5f5f0] px-5">
        <p className="font-semibold text-[#102c24]">
          Loading your dashboard...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen w-full bg-[#f5f5f0] text-[#252b30]">
      {/* Navigation */}
      <header className="border-b border-[#e7e4dc] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/klyro-pw" className="text-2xl font-black text-[#102c24]">
            KLYRO <span className="text-[#d6ad60]">PW</span>
          </Link>

          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="rounded-xl border border-[#102c24] px-4 py-2 text-sm font-bold text-[#102c24] transition hover:bg-[#102c24] hover:text-white disabled:opacity-60"
          >
            {loggingOut ? "Signing out..." : "Sign out"}
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Welcome */}
        <section className="rounded-3xl bg-[#102c24] p-6 text-white sm:p-8 lg:p-10">
          <p className="text-sm font-bold uppercase tracking-widest text-[#d6ad60]">
            Student workspace
          </p>

          <h1 className="mt-4 break-words text-3xl font-black sm:text-4xl lg:text-5xl">
            Welcome, {name}!
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            Manage your research journey, request academic support and keep
            track of your activities with KLYRO PW.
          </p>

          <p className="mt-5 break-all text-sm text-white/65">{email}</p>
        </section>

        {/* Workspace */}
        <section className="mt-10">
          <h2 className="text-2xl font-black text-[#102c24] sm:text-3xl">
            Your workspace
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {/* Research projects */}
            <article className="rounded-2xl border border-[#e7e4dc] bg-white p-6">
              <span className="text-3xl">📚</span>

              <h3 className="mt-4 text-lg font-bold text-[#102c24]">
                Research Projects
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Organise your academic research and monitor your progress.
              </p>

              <Link
                href="/klyro-pw/projects"
                className="mt-5 inline-block text-sm font-bold text-[#9a7535] hover:underline"
              >
                Manage research projects →
              </Link>
            </article>

            {/* Request a service */}
            <article className="rounded-2xl border border-[#e7e4dc] bg-white p-6">
              <span className="text-3xl">📝</span>

              <h3 className="mt-4 text-lg font-bold text-[#102c24]">
                Request a Service
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Request research guidance, data analysis, editing or other
                academic support.
              </p>

              <Link
                href="/klyro-pw/services"
                className="mt-5 inline-block text-sm font-bold text-[#9a7535] hover:underline"
              >
                Request academic support →
              </Link>

              <Link
                href="/klyro-pw#services"
                className="mt-3 block text-sm font-bold text-[#9a7535] hover:underline"
              >
                Explore services →
              </Link>
            </article>

            {/* Account information */}
            <article className="rounded-2xl border border-[#e7e4dc] bg-white p-6">
              <span className="text-3xl">👤</span>

              <h3 className="mt-4 text-lg font-bold text-[#102c24]">
                Account Information
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                View your registered student email address.
              </p>

              <p className="mt-5 break-all text-sm font-semibold text-[#102c24]">
                {email}
              </p>
            </article>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 border-t border-[#e7e4dc] py-6 text-center">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} KLYRO PW. Research. Learn. Excel.
          </p>
        </footer>
      </div>
    </main>
  );
}
