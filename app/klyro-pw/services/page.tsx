
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type ServiceRequest = {
  id: string;
  service_type: string;
  project_title: string | null;
  description: string;
  preferred_date: string | null;
  status: string;
  created_at: string;
};

const serviceOptions = [
  "Research Topic Consultation",
  "Research Proposal Guidance",
  "Literature Review Support",
  "Methodology Guidance",
  "Data Analysis (EViews, SPSS, Stata, Excel)",
  "Editing and Proofreading",
  "Formatting and Referencing",
  "Academic Tutorials",
  "Project Defence Preparation",
  "Other Academic Support",
];

export default function StudentServicesPage() {
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const [serviceType, setServiceType] = useState("");
  const [projectTitle, setProjectTitle] = useState("");
  const [description, setDescription] = useState("");
  
const [preferredDate, setPreferredDate] = useState("");
const [minimumDate, setMinimumDate] = useState("");

useEffect(() => {
  const today = new Date();

  const formattedDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  setMinimumDate(formattedDate);
}, []);


  const supabase = createClient();

  async function loadRequests() {
    const { data: { user }, error: authError } =
      await supabase.auth.getUser();

    if (authError || !user) {
      window.location.href = "/klyro-pw/login";
      return;
    }

    const { data, error } = await supabase
      .from("service_requests")
      .select("*")
      .eq("student_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      setErrorMessage(error.message);
    } else {
      setRequests(data ?? []);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadRequests();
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
      .from("service_requests")
      .insert({
        student_id: user.id,
        service_type: serviceType,
        project_title: projectTitle || null,
        description,
        preferred_date: preferredDate || null,
      });

    if (error) {
      setErrorMessage(error.message);
    } else {
      setMessage("Your service request has been submitted successfully!");
      setServiceType("");
      setProjectTitle("");
      setDescription("");
      setPreferredDate("");
      await loadRequests();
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
        <section className="rounded-3xl bg-[#102c24] p-6 text-white sm:p-9">
          <p className="text-sm font-bold uppercase tracking-widest text-[#d6ad60]">
            Student workspace
          </p>
          <h1 className="mt-3 text-3xl font-black sm:text-4xl">
            Request Academic Support
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/75">
            Tell us what academic support you need. Our team will review your
            request and get back to you.
          </p>
        </section>

        <section className="mt-8 rounded-2xl border border-[#e7e4dc] bg-white p-5 sm:p-8">
          <h2 className="text-xl font-black text-[#102c24]">
            Submit a service request
          </h2>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-bold">
                Service required *
              </label>
              <select
                required
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#102c24]"
              >
                <option value="">Select a service</option>
                {serviceOptions.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold">
                Research project title (optional)
              </label>
              <input
                value={projectTitle}
                onChange={(e) => setProjectTitle(e.target.value)}
                placeholder="Enter your research topic, if applicable"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-[#102c24]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold">
                Describe the support you need *
              </label>
              <textarea
                required
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Explain what you need help with and provide relevant details..."
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-[#102c24]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold">
                Preferred date (optional)
              </label>
              <input
                type="date"
                min={minimumDate}
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-[#102c24] sm:max-w-sm"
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
              {saving ? "Submitting..." : "Submit request"}
            </button>
          </form>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-black text-[#102c24]">
            My service requests
          </h2>

          {loading ? (
            <p className="mt-5 text-slate-500">Loading your requests...</p>
          ) : requests.length === 0 ? (
            <div className="mt-5 rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center">
              <p className="text-slate-500">
                You have not submitted any service requests yet.
              </p>
            </div>
          ) : (
            <div className="mt-5 grid gap-4">
              {requests.map((request) => (
                <article
                  key={request.id}
                  className="min-w-0 rounded-2xl border border-[#e7e4dc] bg-white p-5"
                >
                  <h3 className="break-words text-lg font-bold text-[#102c24]">
                    {request.service_type}
                  </h3>

                  {request.project_title && (
                    <p className="mt-2 break-words text-sm text-slate-500">
                      Project: {request.project_title}
                    </p>
                  )}

                  <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-slate-600">
                    {request.description}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
                    <span className="text-xs text-slate-500">
                      Submitted {new Date(request.created_at).toLocaleDateString()}
                    </span>
                    <span className="rounded-full bg-[#f5f5f0] px-3 py-1 text-xs font-bold text-[#9a7535]">
                      {request.status}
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
