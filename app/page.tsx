
"use client";

import { useState, type FormEvent } from "react";

const services = [
  {
    number: "01",
    icon: "🌐",
    title: "Website Design",
    description:
      "Modern, responsive websites that help your business attract customers and build trust online.",
    features: ["Business websites", "Landing pages", "Portfolio websites"],
  },
  {
    number: "02",
    icon: "📱",
    title: "Social Media Management",
    description:
      "Consistent, engaging social media content that helps your brand connect with its audience.",
    features: ["Content creation", "Social media strategy", "Page management"],
  },
  {
    number: "03",
    icon: "⚙️",
    title: "Business Automation",
    description:
      "Smarter digital workflows that help you save time, manage enquiries and serve customers better.",
    features: ["Enquiry workflows", "Lead management", "Business processes"],
  },
];

const steps = [
  ["01", "Discover", "We understand your business, goals and customers."],
  ["02", "Create", "We design and build a solution for your brand."],
  ["03", "Launch", "We help you go live and move your business forward."],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
const [formMessage, setFormMessage] = useState("");

async function handleEnquiry(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  setSubmitting(true);
  setFormMessage("");

  const form = event.currentTarget;
  const formData = new FormData(form);

  try {
    const response = await fetch("https://formspree.io/f/meaknopg", {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    if (response.ok) {
      setFormMessage("Thank you! Your enquiry has been sent successfully.");
      form.reset();
    } else {
      setFormMessage("Sorry, something went wrong. Please try again.");
    }
  } catch {
    setFormMessage("Connection error. Please check your internet and try again.");
  } finally {
    setSubmitting(false);
  }
}

  return (
    <main className="min-h-screen overflow-hidden bg-[#f4f7fa] text-[#101d35]">
     
<header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
  <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

    {/* LOGO */}
    <a href="#" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#101d35] text-xl font-black text-[#26c6a0]">
        K
      </span>

      <span className="text-lg font-extrabold tracking-tight">
        KLYRO<span className="text-[#26c6a0]">.</span>
        <span className="block text-[10px] font-medium uppercase tracking-[0.25em] text-slate-500">
          Digital Studio
        </span>
      </span>
    </a>

    {/* DESKTOP NAVIGATION */}
    <div className="hidden items-center gap-7 text-sm font-semibold md:flex">
      {[
        ["Services", "#services"],
        ["Pricing", "#pricing"],
        ["Portfolio", "#portfolio"],
        ["About", "#about"],
        ["Process", "#process"],
      ].map(([name, link]) => (
        <a
          key={name}
          href={link}
          className="transition hover:text-[#26a889]"
        >
          {name}
        </a>
      ))}

      <a
        href="#contact"
        className="rounded-full bg-[#101d35] px-6 py-3 text-white transition hover:bg-[#26a889]"
      >
        Let's Talk
      </a>
    </div>

    {/* MOBILE MENU BUTTON */}
    <button
      type="button"
      onClick={() => setMenuOpen(!menuOpen)}
      aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={menuOpen}
      className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white transition hover:bg-slate-100 md:hidden"
    >
      <span className={`h-0.5 w-6 bg-[#101d35] transition-all ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
      <span className={`h-0.5 w-6 bg-[#101d35] transition-all ${menuOpen ? "opacity-0" : ""}`} />
      <span className={`h-0.5 w-6 bg-[#101d35] transition-all ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
    </button>

  </nav>

  {/* MOBILE DROPDOWN */}
  <div
    className={`overflow-hidden border-t border-slate-100 bg-white transition-all duration-300 md:hidden ${
      menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
    }`}
  >
    <div className="mx-auto flex max-w-7xl flex-col px-6 py-4">

      {[
        ["Services", "#services"],
        ["Pricing", "#pricing"],
        ["Portfolio", "#portfolio"],
        ["About", "#about"],
        ["Process", "#process"],
      ].map(([name, link]) => (
        <a
          key={name}
          href={link}
          onClick={() => setMenuOpen(false)}
          className="border-b border-slate-100 py-4 text-sm font-semibold text-[#101d35] transition hover:pl-2 hover:text-[#159b7b]"
        >
          {name}
        </a>
      ))}

      <a
        href="#contact"
        onClick={() => setMenuOpen(false)}
        className="mt-5 rounded-full bg-[#101d35] px-6 py-4 text-center font-bold text-white transition hover:bg-[#159b7b]"
      >
        Let's Talk →
      </a>

    </div>
  </div>
</header>
      <section className="relative bg-[#101d35] px-6 py-24 text-white md:py-36">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#26c6a0]/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">
          <div>
            <span className="mb-8 inline-flex rounded-full border border-[#26c6a0]/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#26c6a0]">
              Your Digital Growth Partner
            </span>

            <h1 className="max-w-2xl text-5xl font-black leading-tight tracking-tight md:text-7xl">
              Build smarter.
              <span className="block text-[#26c6a0]">Grow faster.</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
              We help businesses build a powerful online presence through
              creative websites, engaging social media and smarter digital
              solutions.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#contact" className="rounded-full bg-[#26c6a0] px-8 py-4 font-bold text-[#101d35] transition hover:bg-white">
                Start a Project →
              </a>
              <a href="#services" className="rounded-full border border-slate-500 px-8 py-4 font-semibold transition hover:border-[#26c6a0] hover:text-[#26c6a0]">
                Explore Services
              </a>
            </div>

            <p className="mt-10 text-sm text-slate-400">
              Digital creativity. Practical solutions. Real business growth.
            </p>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur">
              <div className="rounded-2xl bg-[#f4f7fa] p-6 text-[#101d35] md:p-9">
                <div className="flex items-center justify-between border-b border-slate-200 pb-5">
                  <span className="font-extrabold tracking-tight">KLYRO STUDIO</span>
                  <span className="text-xs font-semibold text-[#159b7b]">DIGITAL SOLUTIONS</span>
                </div>
                <div className="py-12">
                  <span className="text-sm font-semibold uppercase tracking-widest text-[#159b7b]">
                    Think beyond ordinary
                  </span>
                  <h2 className="mt-4 text-4xl font-black leading-tight">
                    Your business.
                    <br />
                    Your next level.
                  </h2>
                  <p className="mt-4 leading-7 text-slate-500">
                    Creating digital experiences that make businesses stand out.
                  </p>
                  <div className="mt-8 h-2 w-24 rounded-full bg-[#26c6a0]" />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {["DESIGN", "CREATE", "GROW"].map((item) => (
                    <div key={item} className="rounded-xl bg-white p-3 text-center text-xs font-bold tracking-wider shadow-sm">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 rounded-2xl bg-[#26c6a0] p-5 font-bold text-[#101d35] shadow-xl">
              Ideas into impact.
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-2xl">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#159b7b]">
            What We Do
          </span>
          <h2 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">
            Digital services built around your business.
          </h2>
          <p className="mt-5 leading-8 text-slate-600">
            Everything you need to establish your brand online, connect with
            customers and work more efficiently.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <article key={service.number} className="rounded-3xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-4xl">{service.icon}</span>
                <span className="text-sm font-bold text-[#26a889]">{service.number}</span>
              </div>
              <h3 className="mt-8 text-2xl font-extrabold">{service.title}</h3>
              <p className="mt-4 leading-7 text-slate-600">{service.description}</p>
              <ul className="mt-7 space-y-3 border-t border-slate-100 pt-6">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm font-medium text-slate-700">
                    <span className="text-[#26a889]">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="pricing" className="bg-[#101d35] px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#26c6a0]">
              Transparent Pricing
            </span>
            <h2 className="mt-4 text-4xl font-black md:text-5xl">
              Choose the right solution for your business.
            </h2>
            <p className="mt-5 leading-8 text-slate-300">
              Affordable digital services designed to help your business grow.
              Every project can be customised to your needs.
            </p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            <div className="rounded-3xl bg-white p-8 text-[#101d35]">
              <h3 className="text-xl font-extrabold">Starter Website</h3>
              <p className="mt-3 text-sm text-slate-500">For new and small businesses.</p>
              <p className="mt-7 text-4xl font-black">₦50,000</p>
              <p className="mt-2 text-sm text-slate-500">Starting price · Per project</p>
              <ul className="mt-8 space-y-4 text-sm">
                <li>✓ Professional landing page</li>
                <li>✓ Mobile-friendly design</li>
                <li>✓ Contact information</li>
                <li>✓ WhatsApp integration</li>
              </ul>
              <a href="https://wa.me/2349131927843?text=Hello%20KLYRO,%20I%20am%20interested%20in%20the%20Starter%20Website."
                target="_blank" rel="noopener noreferrer"
                className="mt-9 block rounded-full bg-[#101d35] px-5 py-4 text-center font-bold text-white hover:bg-[#159b7b]">
                Get Started
              </a>
            </div>

            <div className="relative rounded-3xl border-2 border-[#26c6a0] bg-[#1b2c49] p-8">
              <span className="rounded-full bg-[#26c6a0] px-4 py-2 text-xs font-bold text-[#101d35]">
                POPULAR
              </span>
              <h3 className="mt-7 text-xl font-extrabold">Business Website</h3>
              <p className="mt-3 text-sm text-slate-300">For growing businesses and brands.</p>
              <p className="mt-7 text-4xl font-black">₦100,000</p>
              <p className="mt-2 text-sm text-slate-400">Starting price · Per project</p>
              <ul className="mt-8 space-y-4 text-sm text-slate-200">
                <li>✓ Multiple website pages</li>
                <li>✓ Professional design</li>
                <li>✓ Mobile-friendly layout</li>
                <li>✓ WhatsApp and email links</li>
                <li>✓ Basic search optimisation</li>
              </ul>
              <a href="https://wa.me/2349131927843?text=Hello%20KLYRO,%20I%20am%20interested%20in%20the%20Business%20Website."
                target="_blank" rel="noopener noreferrer"
                className="mt-9 block rounded-full bg-[#26c6a0] px-5 py-4 text-center font-bold text-[#101d35] hover:bg-white">
                Get Started
              </a>
            </div>

            <div className="rounded-3xl bg-white p-8 text-[#101d35]">
              <h3 className="text-xl font-extrabold">Growth Package</h3>
              <p className="mt-3 text-sm text-slate-500">For businesses seeking a stronger online presence.</p>
              <p className="mt-7 text-4xl font-black">₦150,000</p>
              <p className="mt-2 text-sm text-slate-500">Starting price · Per project</p>
              <ul className="mt-8 space-y-4 text-sm">
                <li>✓ Business website</li>
                <li>✓ Social media content setup</li>
                <li>✓ WhatsApp integration</li>
                <li>✓ Enquiry workflow setup</li>
                <li>✓ Basic digital strategy</li>
              </ul>
              <a href="https://wa.me/2349131927843?text=Hello%20KLYRO,%20I%20am%20interested%20in%20the%20Growth%20Package."
                target="_blank" rel="noopener noreferrer"
                className="mt-9 block rounded-full bg-[#101d35] px-5 py-4 text-center font-bold text-white hover:bg-[#159b7b]">
                Get Started
              </a>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-7 text-center">
            <h3 className="text-xl font-bold">Social Media Management</h3>
            <p className="mt-3 text-slate-300">Monthly management packages starting from ₦40,000.</p>
            <a href="https://wa.me/2349131927843?text=Hello%20KLYRO,%20I%20want%20to%20know%20about%20social%20media%20management."
              target="_blank" rel="noopener noreferrer"
              className="mt-5 inline-block font-bold text-[#26c6a0] hover:text-white">
              Ask about social media packages →
            </a>
          </div>

          <p className="mt-8 text-center text-xs text-slate-400">
            Prices are starting estimates. Final quotes depend on project requirements.
            Domain, hosting and third-party service costs may be charged separately.
          </p>
        </div>
      </section>

      <section id="portfolio" className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#159b7b]">Our Portfolio</span>
            <h2 className="mt-4 text-4xl font-black md:text-5xl">Ideas brought to life.</h2>
            <p className="mt-5 leading-8 text-slate-600">
              Explore sample digital projects showing how we can help different
              businesses build a stronger online presence.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            <article className="overflow-hidden rounded-3xl border border-slate-200 bg-[#f4f7fa]">
              <div className="flex h-56 items-center justify-center bg-[#ead9c5] p-8">
                <div className="w-full rounded-2xl bg-white p-6 text-center shadow-lg">
                  <span className="text-3xl">🍽️</span>
                  <h3 className="mt-3 text-2xl font-black text-[#713d20]">THE TABLE</h3>
                  <p className="mt-2 text-sm text-slate-500">Good food. Great moments.</p>
                  <span className="mt-4 inline-block rounded-full bg-[#713d20] px-5 py-2 text-xs font-bold text-white">VIEW MENU</span>
                </div>
              </div>
              <div className="p-7">
                <span className="text-xs font-bold uppercase tracking-wider text-[#159b7b]">Demo Project 01</span>
                <h3 className="mt-3 text-xl font-extrabold">Restaurant Website</h3>
                <p className="mt-3 leading-7 text-slate-600">A sample restaurant website concept with menu presentation and customer enquiry features.</p>
                <a
                 href="/portfolio/restaurant"
                   className="mt-5 inline-block rounded-full bg-[#101d35] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#159b7b]"
                   >
                      View Live Demo →
                </a>
              </div>
            </article>

            <article className="overflow-hidden rounded-3xl border border-slate-200 bg-[#f4f7fa]">
              <div className="flex h-56 items-center justify-center bg-[#c9d9e8] p-8">
                <div className="w-full rounded-2xl bg-[#172b45] p-6 text-center text-white shadow-lg">
                  <span className="text-3xl">🏙️</span>
                  <h3 className="mt-3 text-2xl font-black">NORTHSTAR</h3>
                  <p className="mt-2 text-sm text-slate-300">Find your perfect home.</p>
                  <span className="mt-4 inline-block rounded-full bg-[#26c6a0] px-5 py-2 text-xs font-bold text-[#101d35]">EXPLORE HOMES</span>
                </div>
              </div>
              <div className="p-7">
                <span className="text-xs font-bold uppercase tracking-wider text-[#159b7b]">Demo Project 02</span>
                <h3 className="mt-3 text-xl font-extrabold">Real Estate Website</h3>
                <p className="mt-3 leading-7 text-slate-600">A property business concept with property highlights and enquiry-focused presentation.</p>
                <a
                 href="/portfolio/real-estate"
                 className="mt-5 inline-block rounded-full bg-[#101d35] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#159b7b]"
                 >
                    View Live Demo →
                </a>
              </div>
            </article>

            <article className="overflow-hidden rounded-3xl border border-slate-200 bg-[#f4f7fa]">
              <div className="flex h-56 items-center justify-center bg-[#ead8e4] p-8">
                <div className="w-full rounded-2xl bg-white p-6 text-center shadow-lg">
                  <span className="text-3xl">💇🏽‍♀️</span>
                  <h3 className="mt-3 text-2xl font-black tracking-widest text-[#854d70]">BLUSH</h3>
                  <p className="mt-2 text-sm text-slate-500">Beauty begins here.</p>
                  <span className="mt-4 inline-block rounded-full bg-[#854d70] px-5 py-2 text-xs font-bold text-white">BOOK AN APPOINTMENT</span>
                </div>
              </div>
              <div className="p-7">
                <span className="text-xs font-bold uppercase tracking-wider text-[#159b7b]">Demo Project 03</span>
                <h3 className="mt-3 text-xl font-extrabold">Salon Business Design</h3>
                <p className="mt-3 leading-7 text-slate-600">A beauty brand concept with service presentation and appointment enquiry features.</p>
                <a
                 href="/portfolio/salon"
                 className="mt-5 inline-block rounded-full bg-[#101d35] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#159b7b]"
                >
                    View Live Demo →
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="about" className="bg-white px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#159b7b]">About KLYRO</span>
            <h2 className="mt-4 text-4xl font-black leading-tight md:text-5xl">
              We turn digital ideas into business opportunities.
            </h2>
          </div>
          <div>
            <p className="text-lg leading-9 text-slate-600">
              KLYRO Digital Studio is a digital services brand focused on
              helping small businesses grow with practical, creative and
              affordable digital solutions.
            </p>
            <p className="mt-5 leading-8 text-slate-600">
              Whether you are starting a new business or improving an existing
              one, we work to make your digital journey simpler and more effective.
            </p>
          </div>
        </div>
      </section>

      <section id="process" className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#159b7b]">How We Work</span>
          <h2 className="mt-4 text-4xl font-black md:text-5xl">Simple process. Smart results.</h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map(([number, title, description]) => (
            <div key={number} className="rounded-3xl bg-white p-8 shadow-sm">
              <span className="text-4xl font-black text-[#26c6a0]">{number}</span>
              <h3 className="mt-6 text-2xl font-extrabold">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      
<section id="contact" className="bg-[#101d35] px-6 py-24 text-white">
  <div className="mx-auto max-w-4xl">
    <div className="text-center">
      <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#26c6a0]">
        Start a Project
      </span>

      <h2 className="mt-5 text-4xl font-black md:text-6xl">
        Tell Us About Your Business.
      </h2>

      <p className="mx-auto mt-6 max-w-xl leading-8 text-slate-300">
        Complete the form below and our team will get back to you about
        your project.
      </p>
    </div>

    <form
      onSubmit={handleEnquiry}
      className="mt-12 space-y-6 rounded-3xl bg-white p-7 text-[#101d35] shadow-2xl md:p-10"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-bold">Full Name *</label>
          <input
            type="text"
            name="Full Name"
            required
            placeholder="Your full name"
            className="w-full rounded-xl border border-slate-200 px-4 py-4 outline-none focus:border-[#26c6a0]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold">Email Address *</label>
          <input
            type="email"
            name="Email"
            required
            placeholder="you@example.com"
            className="w-full rounded-xl border border-slate-200 px-4 py-4 outline-none focus:border-[#26c6a0]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold">WhatsApp Number *</label>
          <input
            type="tel"
            name="WhatsApp Number"
            required
            placeholder="+234..."
            className="w-full rounded-xl border border-slate-200 px-4 py-4 outline-none focus:border-[#26c6a0]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold">Business Name</label>
          <input
            type="text"
            name="Business Name"
            placeholder="Your business name"
            className="w-full rounded-xl border border-slate-200 px-4 py-4 outline-none focus:border-[#26c6a0]"
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-bold">Service Required *</label>
        <select
          name="Service Required"
          required
          defaultValue=""
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-4 outline-none focus:border-[#26c6a0]"
        >
          <option value="" disabled>Select a service</option>
          <option>Website Design</option>
          <option>Social Media Management</option>
          <option>Business Automation</option>
          <option>Growth Package</option>
          <option>Other</option>
        </select>
      </div>

      <div>
        <label className="mb-2 block text-sm font-bold">Estimated Budget</label>
        <select
          name="Estimated Budget"
          defaultValue=""
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-4 outline-none focus:border-[#26c6a0]"
        >
          <option value="" disabled>Select your budget</option>
          <option>Below ₦50,000</option>
          <option>₦50,000 – ₦100,000</option>
          <option>₦100,000 – ₦200,000</option>
          <option>₦200,000 – ₦500,000</option>
          <option>Above ₦500,000</option>
          <option>Not sure yet</option>
        </select>
      </div>

      <div>
        <label className="mb-2 block text-sm font-bold">Tell Us About Your Project *</label>
        <textarea
          name="Project Description"
          required
          rows={5}
          placeholder="Describe your business and what you want us to create..."
          className="w-full rounded-xl border border-slate-200 px-4 py-4 outline-none focus:border-[#26c6a0]"
        />
      </div>

      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
      />

      <input
        type="hidden"
        name="_subject"
        value="New Customer Enquiry - KLYRO Digital Studio"
      />

      {formMessage && (
        <p role="status" className="rounded-xl bg-slate-100 p-4 text-sm font-semibold">
          {formMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-full bg-[#26c6a0] px-8 py-5 font-bold text-[#101d35] transition hover:bg-[#101d35] hover:text-white disabled:opacity-60"
      >
        {submitting ? "Sending Enquiry..." : "Submit Project Enquiry →"}
      </button>

      <p className="text-center text-xs text-slate-500">
        Your information will be used to respond to your project enquiry.
      </p>
    </form>

    <div className="mt-10 text-center text-sm text-slate-300">
      <p>Email: klyrodigitalstudio@gmail.com</p>
      <p className="mt-2">WhatsApp: +234 913 192 7843</p>
    </div>
  </div>
</section>

      <a
        href="https://wa.me/2349131927843?text=Hello%20KLYRO%20Digital%20Studio,%20I%20need%20help%20with%20your%20services."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with KLYRO on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-4 font-bold text-white shadow-xl transition hover:scale-105"
      >
        <span className="text-xl">☏</span>
        <span>WhatsApp Us</span>
      </a>

      <footer className="bg-[#0b1528] px-6 py-8 text-center text-sm text-slate-400">
        <p>© 2026 KLYRO Digital Studio. All rights reserved.</p>
        <p className="mt-2 text-slate-500">Build smarter. Grow faster.</p>
      </footer>
    </main>
  );
}
