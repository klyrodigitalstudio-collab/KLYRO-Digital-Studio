
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type ResearchProject = {
  id: string;
  title: string;
  academic_level: string | null;
  institution: string | null;
  research_area: string | null;
  description: string | null;
  status: string;
  created_at: string;
};

export default function ResearchProjectsPage() {
  const [projects, setProjects] = useState<ResearchProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const [title, setTitle] = useState("");
  const [level, setLevel] = useState("");
  const [institution, setInstitution] = useState("");
  const [researchArea, setResearchArea] = useState("");
  const [description, setDescription] = useState("");

  const supabase = createClient();

  async function loadProjects() {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      window.location.href = "/klyro-pw/login";
      return;
    }

    const { data, error } = await supabase
      .from("research_projects")
      .select("*")
      .eq("student_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      setErrorMessage(error.message);
    } else {
      setProjects(data ?? []);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadProjects();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setErrorMessage("");

    const { data: { user }, error: authError } =
      await supabase.auth.getUser();

    if (authError || !user) {
      window.location.href = "/klyro-pw/login";
      return;
    }

    const { error } = await supabase
      .from("research_projects")
      .insert({
        student_id: user.id,
        title,
        academic_level: level,
        institution,
        research_area: researchArea,
        description,
      });

    if (error) {
      setErrorMessage(error.message);
    } else {
      setMessage("Your research project has been registered successfully!");
      setTitle("");
      setLevel("");
      setInstitution("");
      setResearchArea("");
      setDescription("");
      await loadProjects();
    }

    setSaving(false);
  }

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#f5f5f0] text-[#252b30]">
      <header className="border-b border-[#e7e4dc] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <Link href="/klyro-pw" className="text-xl font-black text-[#102c24]">
            KLYRO <span className="text-[#d6ad60]">PW</span>
          </Link>

          <Link
            href="/klyro-pw/dashboard"
            className="rounded-xl border border-[#102c24] px-4 py-2 text-sm font-bold text-[#102c24] hover:bg-[#102c24] hover:text-white"
          >
            Back to dashboard
          </Link>
        </div>
      </header>

      <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#102c24] p-6 text-white sm:p-9">
          <p className="text-sm font-bold uppercase tracking-widest text-[#d6ad60]">
            Student workspace
          </p>
          <h1 className="mt-3 text-3xl font-black sm:text-4xl">
            Research Projects
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/75">
            Register and organise your academic research projects in one place.
          </p>
        </div>

        <section className="mt-8 rounded-2xl border border-[#e7e4dc] bg-white p-5 sm:p-8">
          <h2 className="text-xl font-black text-[#102c24]">
            Register a research project
          </h2>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-bold">
                Research project title *
              </label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter your research topic"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-[#102c24]"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-bold">
                  Academic level
                </label>
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#102c24]"
                >
                  <option value="">Select academic level</option>
                  <option>Undergraduate</option>
                  <option>Postgraduate Diploma</option>
                  <option>Master's</option>
                  <option>PhD</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold">
                  Institution
                </label>
                <input
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  placeholder="University or institution"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-[#102c24]"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold">
                Research area or department
              </label>
              <input
                value={researchArea}
                onChange={(e) => setResearchArea(e.target.value)}
                placeholder="e.g. Economics, Business Administration"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-[#102c24]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold">
                Project description
              </label>
              <textarea
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Briefly describe your research project..."
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-[#102c24]"
              />
            </div>

            {message && (
              <p className="rounded-xl bg-green-50 p-3 text-sm text-green-700">
                {message}
              </p>
            )}

            {errorMessage && (
              <p className="break-words rounded-xl bg-red-50 p-3 text-sm text-red-700">
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-xl bg-[#102c24] px-6 py-3 font-bold text-white transition hover:bg-[#1b4437] disabled:opacity-60 sm:w-auto"
            >
              {saving ? "Saving project..." : "Register project"}
            </button>
          </form>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-black text-[#102c24]">
            My research projects
          </h2>

          {loading ? (
            <p className="mt-5 text-slate-500">Loading your projects...</p>
          ) : projects.length === 0 ? (
            <div className="mt-5 rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center">
              <p className="text-slate-500">
                You have not registered any research projects yet.
              </p>
            </div>
          ) : (
            <div className="mt-5 grid gap-4">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="min-w-0 rounded-2xl border border-[#e7e4dc] bg-white p-5"
                >
                  <h3 className="break-words text-lg font-bold text-[#102c24]">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    {project.academic_level || "Academic level not specified"}
                    {project.institution ? ` · ${project.institution}` : ""}
                  </p>

                  {project.research_area && (
                    <p className="mt-2 text-sm text-slate-600">
                      Research area: {project.research_area}
                    </p>
                  )}

                  {project.description && (
                    <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-slate-600">
                      {project.description}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
                    <span className="text-xs text-slate-500">
                      Registered {new Date(project.created_at).toLocaleDateString()}
                    </span>
                    <span className="rounded-full bg-[#f5f5f0] px-3 py-1 text-xs font-bold text-[#9a7535]">
                      {project.status}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
