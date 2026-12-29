
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KLYRO PW | Research. Learn. Excel.",
  description:
    "Academic research guidance, data analysis support, editing and practical research tutorials from KLYRO PW, part of the KLYRO family.",
};

const services = [
  {
    number: "01",
    title: "Project & Research Guidance",
    description:
      "Structured guidance for undergraduate and postgraduate research, from refining a topic to planning a clear methodology.",
    items: [
      "Topic development",
      "Proposal consultation",
      "Literature review guidance",
      "Research structure and methodology",
    ],
  },
  {
    number: "02",
    title: "Data Analysis Support",
    description:
      "Learn how to organise, analyse and interpret research data using commonly used statistical tools.",
    items: [
      "EViews and SPSS guidance",
      "Excel data preparation",
      "Regression and diagnostic guidance",
      "Interpretation of results",
    ],
  },
  {
    number: "03",
    title: "Academic Editing & Formatting",
    description:
      "Improve the clarity, consistency and presentation of your own academic writing while retaining your ideas and authorship.",
    items: [
      "Proofreading and language editing",
      "APA and Harvard formatting",
      "Citation and reference checks",
      "Document presentation",
    ],
  },
  {
    number: "04",
    title: "Research Tutorials",
    description:
      "Practical, one-to-one learning sessions designed to build confidence and independent research skills.",
    items: [
      "Research methods",
      "EViews and SPSS tutorials",
      "Academic writing skills",
      "Presentation and defence coaching",
    ],
  },
];

const steps = [
  [
    "01",
    "Tell us what you need",
    "Share your research area, current stage and the kind of guidance you are looking for.",
  ],
  [
    "02",
    "Discuss a support plan",
    "We review your request and clarify the scope, timeline and applicable fee before work begins.",
  ],
  [
    "03",
    "Learn and make progress",
    "Receive the agreed guidance, feedback or tutorial, and take the next step in your research.",
  ],
];

export default function KlyroPwPage() {
  return (
    <main className="min-h-screen bg-[#f5f5f0] text-[#252b30]">
      {/* HEADER AND NAVIGATION */}
      <header className="sticky top-0 z-40 border-b border-[#102c24]/10 bg-[#f5f5f0]/95 backdrop-blur">
        <nav className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <a
            href="/"
            aria-label="KLYRO Digital Studio home"
            className="flex items-center gap-3"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#102c24] text-xl font-black text-[#d6ad60]">
              K
            </span>

            <span className="whitespace-nowrap text-lg font-extrabold tracking-tight">
              KLYRO<span className="text-[#d6ad60]">.</span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                A KLYRO family brand
              </span>
            </span>
          </a>

          {/* MAIN NAVIGATION */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold sm:gap-3 sm:text-sm">
            <a
              href="#services"
              className="hidden hover:text-[#9a7535] lg:inline"
            >
              Services
            </a>

            <a
              href="#how-it-works"
              className="hidden hover:text-[#9a7535] lg:inline"
            >
              How it works
            </a>

            <a
              href="#about"
              className="hidden hover:text-[#9a7535] lg:inline"
            >
              About
            </a>

            {/* STUDENT LOGIN */}
            <a
              href="/klyro-pw/login"
              className="rounded-full border border-[#102c24] px-3 py-2 text-[#102c24] transition hover:bg-[#102c24] hover:text-white sm:px-4"
            >
              Student Login
            </a>

            {/* ADMINISTRATOR LOGIN */}
            <a
              href="/klyro-pw/login"
              className="rounded-full border border-[#d6ad60] bg-[#d6ad60] px-3 py-2 text-[#102c24] transition hover:bg-[#e6c47f] sm:px-4"
            >
              Admin Login
            </a>

            {/* STUDENT REGISTRATION */}
            <a
              href="/klyro-pw/register"
              className="rounded-full bg-[#102c24] px-3 py-2 text-white transition hover:bg-[#244b3e] sm:px-4"
            >
              Get Started
            </a>
          </div>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#102c24] px-6 py-24 text-white md:py-32">
        <div className="absolute -right-32 -top-28 h-96 w-96 rounded-full bg-[#d6ad60]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="inline-flex rounded-full border border-[#d6ad60]/50 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-[#d6ad60]">
              Academic research & learning support
            </span>

            <h1 className="mt-8 max-w-3xl text-5xl font-black leading-[1.08] tracking-tight md:text-7xl">
              Your research journey,{" "}
              <span className="text-[#d6ad60]">made clearer.</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-white/70">
              Practical academic guidance, data analysis support and research
              tutorials to help you build skills and move forward with
              confidence.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-full bg-[#d6ad60] px-8 py-4 font-extrabold text-[#102c24] transition hover:bg-white"
              >
                Discuss your research →
              </a>

              <a
                href="#services"
                className="rounded-full border border-white/30 px-8 py-4 font-bold transition hover:border-[#d6ad60] hover:text-[#d6ad60]"
              >
                Explore services
              </a>
            </div>

            <p className="mt-9 text-sm font-medium tracking-wide text-white/50">
              RESEARCH. LEARN. EXCEL.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur">
            <div className="rounded-[1.5rem] bg-[#f5f5f0] p-7 text-[#102c24] md:p-9">
              <div className="flex items-center justify-between border-b border-[#102c24]/10 pb-5">
                <span className="font-black tracking-tight">KLYRO PW</span>
                <span className="text-xs font-bold uppercase tracking-widest text-[#9a7535]">
                  Academic support
                </span>
              </div>

              <div className="py-10">
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#102c24]/[0.06] text-[#102c24]"
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 48 48"
                    className="h-10 w-10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M24 13c-5-4-11-4-17-2v24c6-2 12-2 17 2 5-4 11-4 17-2V11c-6-2-12-2-17 2Z" />
                    <path d="M24 13v24M12 18c3-.5 6 0 8 1M12 25c3-.5 6 0 8 1M28 19c2-1 5-1.5 8-1M28 26c2-1 5-1.5 8-1" />
                  </svg>
                </div>

                <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-[#9a7535]">
                  Clarity at every stage
                </p>

                <h2 className="mt-3 text-3xl font-black leading-tight">
                  Understand your research. Own your work.
                </h2>

                <p className="mt-4 leading-7 text-slate-600">
                  Guidance that strengthens your knowledge, process and
                  confidence.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-extrabold tracking-wider">
                <span className="rounded-lg bg-white p-3">GUIDE</span>
                <span className="rounded-lg bg-white p-3">ANALYSE</span>
                <span className="rounded-lg bg-white p-3">GROW</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="scroll-mt-24 px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 md:items-end">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#9a7535]">
              A KLYRO family brand
            </p>

            <h2 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
              Academic support built around your learning.
            </h2>
          </div>

          <p className="leading-8 text-slate-600">
            KLYRO PW is the academic research and learning-support division of
            KLYRO Digital Studio. We support undergraduate and postgraduate
            students across business, economics, social sciences and humanities
            with consultations, practical learning and editorial assistance.
          </p>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section
        id="services"
        className="scroll-mt-24 bg-white px-6 py-20 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#9a7535]">
              What we do
            </p>

            <h2 className="mt-4 text-3xl font-black md:text-5xl">
              Support for every research stage.
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Choose the type of guidance that matches your current needs.
              Complex requests can be scoped and quoted individually.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.number}
                className="rounded-3xl border border-[#102c24]/10 bg-[#f5f5f0] p-7 md:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black text-[#9a7535]">
                    {service.number}
                  </span>
                  <span className="h-px w-16 bg-[#d6ad60]" />
                </div>

                <h3 className="mt-7 text-2xl font-black">
                  {service.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {service.description}
                </p>

                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2 text-sm font-semibold text-[#34443d]"
                    >
                      <span className="text-[#9a7535]">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="scroll-mt-24 px-6 py-20 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#9a7535]">
            A simple process
          </p>

          <h2 className="mt-4 text-3xl font-black md:text-5xl">
            From question to clear next steps.
          </h2>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {steps.map(([number, title, description]) => (
              <article
                key={number}
                className="rounded-3xl bg-[#102c24] p-8 text-white"
              >
                <span className="text-sm font-black text-[#d6ad60]">
                  {number}
                </span>

                <h3 className="mt-7 text-xl font-extrabold">{title}</h3>

                <p className="mt-3 leading-7 text-white/65">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ACADEMIC INTEGRITY */}
      <section className="bg-[#e9e9df] px-6 py-16">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#9a7535]">
            Our commitment
          </p>

          <h2 className="mt-4 text-2xl font-black md:text-4xl">
            Your ideas. Your understanding. Your academic work.
          </h2>

          <p className="mx-auto mt-5 max-w-3xl leading-8 text-slate-600">
            KLYRO PW provides guidance, tutoring, feedback and editing support.
            Students remain responsible for their research decisions, learning
            and final academic submissions. We do not offer to impersonate
            students or produce work for dishonest submission.
          </p>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="scroll-mt-24 bg-[#102c24] px-6 py-20 text-white md:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#d6ad60]">
              Let's get started
            </p>

            <h2 className="mt-4 max-w-2xl text-3xl font-black md:text-5xl">
              What stage is your research at?
            </h2>

            <p className="mt-5 max-w-xl leading-8 text-white/65">
              Tell us what you are working on and the support you need. We will
              respond to discuss the next steps and scope.
            </p>
          </div>

          <a
            href="mailto:klyrodigitalstudio@gmail.com?subject=KLYRO%20PW%20Academic%20Support%20Enquiry"
            className="inline-flex justify-center rounded-full bg-[#d6ad60] px-8 py-4 font-extrabold text-[#102c24] transition hover:bg-white"
          >
            Email KLYRO PW →
          </a>
        </div>

        <div className="mx-auto mt-14 max-w-7xl border-t border-white/15 pt-7 text-sm text-white/55">
          <p>Part of KLYRO Digital Studio · klyrodigitalstudio@gmail.com</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0a1e18] px-6 py-7 text-center text-xs text-white/50">
        <p>
          © 2026 KLYRO PW. A KLYRO Digital Studio brand. All rights reserved.
        </p>

        <a
          href="/"
          className="mt-2 inline-block hover:text-[#d6ad60]"
        >
          Back to KLYRO Digital Studio
        </a>
      </footer>
    </main>
  );
}
