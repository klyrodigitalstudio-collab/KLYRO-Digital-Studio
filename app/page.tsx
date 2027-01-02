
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
    <div className="hidden items-center gap-5 text-xs font-semibold lg:flex">
      {[
        ["Services", "#services"],
        ["Portfolio", "#portfolio"],
        ["Pricing", "#pricing"],
        ["About", "#about"],
        ["Why KLYRO", "#why-choose-us"],
        ["How It Works", "#how-it-works"],
        ["FAQ", "#faq"],
      ].map(([name, link]) => (
        <a
          key={name}
          href={link}
          className="whitespace-nowrap transition hover:text-[#26a889]"
        >
          {name}
        </a>
      ))}

      <a
        href="#contact-cta"
        className="whitespace-nowrap rounded-full bg-[#101d35] px-5 py-3 text-white transition hover:bg-[#26a889]"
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
      className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white transition hover:bg-slate-100 lg:hidden"
    >
      <span className={`h-0.5 w-6 bg-[#101d35] transition-all ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
      <span className={`h-0.5 w-6 bg-[#101d35] transition-all ${menuOpen ? "opacity-0" : ""}`} />
      <span className={`h-0.5 w-6 bg-[#101d35] transition-all ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
    </button>

  </nav>

  {/* MOBILE DROPDOWN */}
  <div
    className={`overflow-hidden border-t border-slate-100 bg-white transition-all duration-300 lg:hidden ${
      menuOpen ? "max-h-[36rem] opacity-100" : "max-h-0 opacity-0"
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
      
<section className="relative overflow-hidden bg-[#101d35] px-6 py-24 text-white md:py-36">
  <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#26c6a0]/10 blur-3xl" />
  <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#26c6a0]/10 blur-3xl" />

  <div className="relative mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">
    <div>
      <span className="mb-8 inline-flex rounded-full border border-[#26c6a0]/40 bg-[#26c6a0]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#26c6a0]">
        Your Digital Growth Partner
      </span>

      <h1 className="max-w-2xl text-5xl font-black leading-tight tracking-tight md:text-7xl">
         Website Design & Digital Solutions
         <span className="block text-[#26c6a0]">
          for Businesses in Nigeria.
        </span>
      </h1>

      <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
         KLYRO Digital Studio helps businesses in Nigeria build a
          strong online presence through professional website design,
          social media management and business automation.
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        <a
          href="#contact"
          className="rounded-full bg-[#26c6a0] px-8 py-4 font-bold text-[#101d35] transition hover:bg-white"
        >
          Get a Free Quote →
        </a>

        <a
          href="#portfolio"
          className="rounded-full border border-slate-500 px-8 py-4 font-semibold transition hover:border-[#26c6a0] hover:text-[#26c6a0]"
        >
          View Our Work
        </a>
      </div>

      <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
        <span>✓ Professional Design</span>
        <span>✓ Mobile Friendly</span>
        <span>✓ Customer Focused</span>
      </div>

      <p className="mt-8 text-sm text-slate-400">
        Build smarter. Grow faster. Stand out online.
      </p>
    </div>

    <div className="relative">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur">
        <div className="rounded-2xl bg-[#f4f7fa] p-6 text-[#101d35] md:p-9">
          <div className="flex items-center justify-between border-b border-slate-200 pb-5">
            <span className="font-extrabold tracking-tight">KLYRO STUDIO</span>
            <span className="text-xs font-semibold text-[#159b7b]">
              DIGITAL SOLUTIONS
            </span>
          </div>

          <div className="py-12">
            <span className="text-sm font-semibold uppercase tracking-widest text-[#159b7b]">
              Your next chapter starts here
            </span>

            <h2 className="mt-4 text-4xl font-black leading-tight">
              Your Business.
              <br />
              Your Vision.
              <br />
              Your Growth.
            </h2>

            <p className="mt-4 leading-7 text-slate-500">
              We create digital experiences that help your business
              make a lasting impression and connect with customers.
            </p>

            <div className="mt-8 h-2 w-24 rounded-full bg-[#26c6a0]" />
          </div>

          <div className="grid grid-cols-3 gap-3">
            {["DESIGN", "CREATE", "GROW"].map((item) => (
              <div
                key={item}
                className="rounded-xl bg-white p-3 text-center text-xs font-bold tracking-wider shadow-sm"
              >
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
              <p className="mt-7 text-4xl font-black">₦120,000</p>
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
              <p className="mt-7 text-4xl font-black">₦250,000</p>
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
              <p className="mt-7 text-4xl font-black">₦400,000</p>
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

          {/* OPTIONAL MONTHLY WEBSITE MAINTENANCE */}
          <div className="mt-10 rounded-2xl border border-[#26c6a0]/30 bg-[#1b2c49] p-7 md:p-9">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#26c6a0]">
                Optional Add-on Service
              </span>

              <h3 className="mt-4 text-2xl font-black md:text-3xl">
                Monthly Website Maintenance
              </h3>

              <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">
                Keep your website secure, updated and running smoothly
                with KLYRO's monthly maintenance service. This service
                is optional and can be added to any website package.
              </p>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {[
                { name: "Starter Website", price: "₦20,000" },
                { name: "Business Website", price: "₦35,000" },
                { name: "Growth Package", price: "₦50,000" },
              ].map((plan) => (
                <div
                  key={plan.name}
                  className="rounded-2xl border border-white/10 bg-[#101d35] p-6 text-center"
                >
                  <h4 className="font-bold">{plan.name}</h4>
                  <p className="mt-4 text-3xl font-black text-[#26c6a0]">
                    {plan.price}
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Per month
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-7 text-center text-xs leading-6 text-slate-400">
              Domain registration, hosting renewals and major website
              redesigns are charged separately where applicable.
            </p>
          </div>
          
            <p className="mt-3 text-slate-300">Monthly management packages starting from ₦50,000.</p>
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

      
<section id="portfolio" className="bg-white px-6 py-28">
  <div className="mx-auto max-w-7xl">

    {/* SECTION INTRODUCTION */}
    <div className="mx-auto max-w-3xl text-center">
      <span className="inline-flex rounded-full border border-[#26c6a0]/30 bg-[#26c6a0]/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#159b7b]">
        Our Portfolio
      </span>

      <h2 className="mt-6 text-4xl font-black leading-tight tracking-tight md:text-6xl">
        Digital experiences designed to make businesses stand out.
      </h2>

      <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
        At KLYRO Digital Studio, we believe every business deserves a
        professional online presence. Explore our website concepts and
        discover how thoughtful design, useful features and modern
        technology can help businesses connect with more customers.
      </p>
    </div>

    {/* PORTFOLIO PROJECTS */}
    <div className="mt-20 space-y-20">

      {/* PROJECT 01 - RESTAURANT */}
      <article className="grid overflow-hidden rounded-[2rem] border border-slate-200 bg-[#f8f5f0] shadow-sm transition duration-300 hover:shadow-xl lg:grid-cols-2">

        <div className="relative min-h-[360px] overflow-hidden bg-[#6f412b]">
          <div
            className="absolute inset-0 bg-cover bg-center transition duration-700 hover:scale-105"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=90')",
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#24150e]/90 via-[#24150e]/20 to-transparent" />

          <div className="absolute left-6 top-6 rounded-full bg-white/90 px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#713d20]">
            Demo Project 01
          </div>

          <div className="absolute bottom-8 left-8 right-8 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-200">
              Restaurant & Hospitality
            </p>
            <h3 className="mt-3 text-5xl font-black tracking-widest">
              THE TABLE
            </h3>
            <p className="mt-3 max-w-sm text-sm leading-7 text-white/80">
              Good food. Great moments. An online experience
              created for food lovers.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center p-8 md:p-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#159b7b]">
            Website Design
          </span>

          <h3 className="mt-4 text-3xl font-black">
            Restaurant Website
          </h3>

          <p className="mt-5 leading-8 text-slate-600">
            A modern restaurant website concept designed to showcase
            delicious meals, communicate the restaurant's identity and
            make it easier for customers to explore the menu and make
            enquiries.
          </p>

          <div className="mt-8">
            <h4 className="text-sm font-extrabold uppercase tracking-wider">
              Key Features
            </h4>

            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {[
                "Beautiful food presentation",
                "Digital menu section",
                "Restaurant information",
                "Customer enquiry options",
                "Mobile-friendly layout",
                "WhatsApp contact integration",
              ].map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-slate-600">
                  <span className="mt-0.5 font-black text-[#159b7b]">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="/portfolio/restaurant"
              className="inline-flex items-center gap-3 rounded-full bg-[#101d35] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#159b7b]"
            >
              Explore Live Demo
              <span>→</span>
            </a>

            <a
              href="https://wa.me/2349131927843?text=Hello%20KLYRO,%20I%20am%20interested%20in%20a%20restaurant%20website."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-[#101d35] px-7 py-4 text-sm font-bold text-[#101d35] transition hover:bg-[#101d35] hover:text-white"
            >
              Build Something Similar
            </a>
          </div>
        </div>
      </article>

      {/* PROJECT 02 - REAL ESTATE */}
      <article className="grid overflow-hidden rounded-[2rem] border border-slate-200 bg-[#f2f6fa] shadow-sm transition duration-300 hover:shadow-xl lg:grid-cols-2">

        <div className="relative min-h-[360px] overflow-hidden bg-[#243d58] lg:order-2">
          <div
            className="absolute inset-0 bg-cover bg-center transition duration-700 hover:scale-105"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=90')",
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#101d35]/95 via-[#101d35]/25 to-transparent" />

          <div className="absolute left-6 top-6 rounded-full bg-[#26c6a0] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#101d35]">
            Demo Project 02
          </div>

          <div className="absolute bottom-8 left-8 right-8 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#26c6a0]">
              Real Estate & Properties
            </p>
            <h3 className="mt-3 text-5xl font-black tracking-wider">
              NORTHSTAR
            </h3>
            <p className="mt-3 max-w-sm text-sm leading-7 text-white/80">
              Find your perfect home. Discover properties
              through a better digital experience.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center p-8 md:p-12 lg:order-1">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#159b7b]">
            Website Design
          </span>

          <h3 className="mt-4 text-3xl font-black">
            Real Estate Website
          </h3>

          <p className="mt-5 leading-8 text-slate-600">
            A professional property website concept created for real
            estate agencies and property businesses. It presents
            available properties in an organised way and gives
            prospective buyers an easier way to find and enquire
            about properties.
          </p>

          <div className="mt-8">
            <h4 className="text-sm font-extrabold uppercase tracking-wider">
              Key Features
            </h4>

            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {[
                "Property listing display",
                "Property search functionality",
                "Category filtering",
                "Property price information",
                "Detailed property cards",
                "Customer enquiry integration",
              ].map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-slate-600">
                  <span className="mt-0.5 font-black text-[#159b7b]">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="/portfolio/real-estate"
              className="inline-flex items-center gap-3 rounded-full bg-[#101d35] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#159b7b]"
            >
              Explore Live Demo
              <span>→</span>
            </a>

            <a
              href="https://wa.me/2349131927843?text=Hello%20KLYRO,%20I%20am%20interested%20in%20a%20real%20estate%20website."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-[#101d35] px-7 py-4 text-sm font-bold text-[#101d35] transition hover:bg-[#101d35] hover:text-white"
            >
              Build Something Similar
            </a>
          </div>
        </div>
      </article>

      {/* PROJECT 03 - SALON */}
      <article className="grid overflow-hidden rounded-[2rem] border border-slate-200 bg-[#faf5f8] shadow-sm transition duration-300 hover:shadow-xl lg:grid-cols-2">

        <div className="relative min-h-[360px] overflow-hidden bg-[#854d70]">
          <div
            className="absolute inset-0 bg-cover bg-center transition duration-700 hover:scale-105"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=90')",
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#321c2b]/95 via-[#542e43]/25 to-transparent" />

          <div className="absolute left-6 top-6 rounded-full bg-white/90 px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#854d70]">
            Demo Project 03
          </div>

          <div className="absolute bottom-8 left-8 right-8 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-pink-200">
              Beauty & Lifestyle
            </p>
            <h3 className="mt-3 text-6xl font-black tracking-[0.2em]">
              BLUSH
            </h3>
            <p className="mt-3 max-w-sm text-sm leading-7 text-white/80">
              Beauty begins with you. A stylish online presence
              for modern beauty businesses.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center p-8 md:p-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#159b7b]">
            Website Design
          </span>

          <h3 className="mt-4 text-3xl font-black">
            Salon & Beauty Website
          </h3>

          <p className="mt-5 leading-8 text-slate-600">
            An elegant beauty business website concept designed to
            highlight salon services, communicate the brand's style
            and help potential customers discover available
            treatments and make appointment enquiries.
          </p>

          <div className="mt-8">
            <h4 className="text-sm font-extrabold uppercase tracking-wider">
              Key Features
            </h4>

            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {[
                "Elegant website design",
                "Beauty service presentation",
                "Service and pricing display",
                "Photo gallery",
                "Appointment enquiry options",
                "WhatsApp integration",
              ].map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-slate-600">
                  <span className="mt-0.5 font-black text-[#159b7b]">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="/portfolio/salon"
              className="inline-flex items-center gap-3 rounded-full bg-[#101d35] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#159b7b]"
            >
              Explore Live Demo
              <span>→</span>
            </a>

            <a
              href="https://wa.me/2349131927843?text=Hello%20KLYRO,%20I%20am%20interested%20in%20a%20salon%20website."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-[#101d35] px-7 py-4 text-sm font-bold text-[#101d35] transition hover:bg-[#101d35] hover:text-white"
            >
              Build Something Similar
            </a>
          </div>
        </div>
      </article>

    </div>

    {/* PORTFOLIO VALUE SECTION */}
    <div className="mt-24 rounded-[2rem] bg-[#101d35] px-8 py-14 text-white md:px-14">
      <div className="grid items-center gap-10 md:grid-cols-2">

        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#26c6a0]">
            More Than Just Design
          </span>

          <h3 className="mt-5 text-3xl font-black leading-tight md:text-4xl">
            Your website should work as hard as your business does.
          </h3>

          <p className="mt-5 leading-8 text-slate-300">
            We focus on creating digital experiences that are
            attractive, easy to navigate and built around the
            needs of your customers. From the first impression
            to the final enquiry, every detail matters.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ["01", "Modern Design", "Clean layouts that represent your brand professionally."],
            ["02", "Mobile Responsive", "Experiences designed to work across different screen sizes."],
            ["03", "Customer Focused", "Clear information and easy ways for customers to reach you."],
            ["04", "Business Growth", "Digital foundations that support your business goals."],
          ].map(([number, title, description]) => (
            <div
              key={number}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <span className="text-sm font-black text-[#26c6a0]">
                {number}
              </span>
              <h4 className="mt-3 font-extrabold">{title}</h4>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                {description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>

    {/* FINAL CALL TO ACTION */}
    <div className="mt-24 text-center">
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#159b7b]">
        Have a Project in Mind?
      </span>

      <h3 className="mx-auto mt-5 max-w-3xl text-3xl font-black leading-tight md:text-5xl">
        Let's create a digital experience for your business.
      </h3>

      <p className="mx-auto mt-5 max-w-xl leading-8 text-slate-600">
        Whether you run a restaurant, property business, salon,
        retail store or growing brand, KLYRO can help you build
        a professional online presence.
      </p>

      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <a
          href="#contact"
          className="rounded-full bg-[#26c6a0] px-9 py-4 font-bold text-[#101d35] transition hover:bg-[#101d35] hover:text-white"
        >
          Start Your Project →
        </a>

        <a
          href="https://wa.me/2349131927843?text=Hello%20KLYRO%20Digital%20Studio,%20I%20would%20like%20to%20discuss%20a%20website%20project."
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-[#101d35] px-9 py-4 font-bold text-[#101d35] transition hover:bg-[#101d35] hover:text-white"
        >
          Chat on WhatsApp
        </a>
      </div>
    </div>

    <p className="mt-16 text-center text-xs leading-6 text-slate-400">
      Note: The projects displayed above are demonstration website concepts
      created to showcase KLYRO Digital Studio's design and development
      capabilities. They are not representations of actual client businesses.
    </p>

  </div>
</section>

<section className="bg-[#f4f7fa] px-6 py-24">
  <div className="mx-auto max-w-7xl">
    <div className="text-center">
      <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#159b7b]">
        The KLYRO Difference
      </span>

      <h2 className="mt-4 text-3xl font-black text-[#101d35] md:text-5xl">
        What You Can Expect From Us.
      </h2>

      <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
        Every project deserves attention, creativity and a clear focus
        on helping your business build a stronger online presence.
      </p>
    </div>

    <div className="mt-14 grid gap-6 md:grid-cols-3">
      {[
        {
          icon: "✦",
          title: "Professional Quality",
          description:
            "Thoughtful designs that present your business with confidence and credibility.",
        },
        {
          icon: "✓",
          title: "Clear Communication",
          description:
            "A straightforward process that keeps you informed as your project develops.",
        },
        {
          icon: "↗",
          title: "Growth Focused",
          description:
            "Digital solutions designed around your business goals and customer needs.",
        },
      ].map((item) => (
        <div
          key={item.title}
          className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e5faf4] text-2xl font-black text-[#159b7b]">
            {item.icon}
          </div>

          <h3 className="mt-6 text-xl font-extrabold text-[#101d35]">
            {item.title}
          </h3>

          <p className="mt-3 leading-7 text-slate-600">
            {item.description}
          </p>
        </div>
      ))}
    </div>

    <div className="mt-12 text-center">
      <a
        href="#contact"
        className="inline-block rounded-full bg-[#101d35] px-9 py-4 font-bold text-white transition hover:bg-[#26c6a0] hover:text-[#101d35]"
      >
        Let's Work Together →
      </a>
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

      

      {/* WHY CHOOSE KLYRO */}
      <section id="why-choose-us" className="bg-[#101d35] px-6 py-24 text-white">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#26c6a0]">
              The KLYRO Advantage
            </p>

            <h2 className="mt-4 text-3xl font-black md:text-5xl">
              Why Choose KLYRO?
            </h2>

            <p className="mt-5 leading-7 text-slate-300">
              We combine creativity, technology and a business-focused
              approach to help your brand build a stronger digital presence.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: "🎨",
                title: "Professional Design",
                description:
                  "Clean, modern and attractive designs that reflect your brand and help build customer trust.",
              },
              {
                icon: "📱",
                title: "Mobile-Friendly Websites",
                description:
                  "Responsive websites designed to work smoothly across phones, tablets and desktop devices.",
              },
              {
                icon: "🎯",
                title: "Business-Focused Solutions",
                description:
                  "We focus on your business goals and create digital solutions that serve your customers.",
              },
              {
                icon: "🤝",
                title: "Clear Communication",
                description:
                  "We keep you informed throughout your project and make sure expectations are clear.",
              },
              {
                icon: "⚡",
                title: "Reliable Delivery",
                description:
                  "We work with an agreed project scope and timeline, keeping quality and usability in focus.",
              },
              {
                icon: "🛠️",
                title: "Ongoing Support",
                description:
                  "Optional maintenance and support services help you keep your website updated after launch.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-7 transition hover:-translate-y-1 hover:border-[#26c6a0]/50 hover:bg-white/10"
              >
                <span className="text-3xl">{item.icon}</span>

                <h3 className="mt-6 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <a
              href="https://wa.me/2349131927843"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full bg-[#26c6a0] px-8 py-4 font-bold text-[#101d35] transition hover:bg-[#20b18e]"
            >
              Work With KLYRO
            </a>
          </div>
        </div>
      </section>


      {/* HOW IT WORKS */}
      <section id="how-it-works" className="bg-white px-6 py-24 text-[#101d35]">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#26c6a0]">
              Simple Process
            </p>

            <h2 className="mt-4 text-3xl font-black md:text-5xl">
              How It Works
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#526174]">
              Getting your business online with KLYRO is simple.
              We guide you through every step, from the first conversation
              to the final launch.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                number: "01",
                title: "Discovery",
                description:
                  "Tell us about your business, your goals and what you want your website to achieve.",
                icon: "💬",
              },
              {
                number: "02",
                title: "Planning",
                description:
                  "We discuss your project requirements, design direction, features and pricing.",
                icon: "📝",
              },
              {
                number: "03",
                title: "Development",
                description:
                  "We design and build your website with attention to quality, usability and responsiveness.",
                icon: "💻",
              },
              {
                number: "04",
                title: "Review & Launch",
                description:
                  "We review the finished website with you, make agreed final adjustments and prepare it for launch.",
                icon: "🚀",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="relative rounded-2xl border border-slate-200 bg-[#f4f7fa] p-7 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{step.icon}</span>
                  <span className="text-sm font-black tracking-widest text-[#26c6a0]">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold">{step.title}</h3>

                <p className="mt-3 text-sm leading-7 text-[#526174]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <a
              href="https://wa.me/2349131927843"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full bg-[#26c6a0] px-8 py-4 font-bold text-[#101d35] transition hover:bg-[#20b18e]"
            >
              Start Your Project
            </a>
          </div>
        </div>
      </section>



      {/* FINAL CALL TO ACTION */}
      <section id="contact-cta" className="relative overflow-hidden bg-[#101d35] px-6 py-24 text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#26c6a0]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#26c6a0]/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#26c6a0]">
            Your Next Step Starts Here
          </p>

          <h2 className="mt-5 text-3xl font-black leading-tight md:text-5xl">
            Ready to Take Your Business to the Next Level?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
            Let's build a stronger digital presence for your business.
            Whether you need a professional website, social media management
            or business automation, KLYRO is ready to help.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="https://wa.me/2349131927843"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#26c6a0] px-9 py-4 font-bold text-[#101d35] transition hover:bg-[#20b18e]"
            >
              Start Your Project on WhatsApp
            </a>

            <a
              href="mailto:klyrodigitalstudio@gmail.com"
              className="rounded-full border border-white/30 px-9 py-4 font-bold text-white transition hover:border-[#26c6a0] hover:text-[#26c6a0]"
            >
              Send Us an Email
            </a>
          </div>

          <p className="mt-8 text-sm text-slate-400">
            Build smarter. Grow faster. Build with KLYRO.
          </p>
        </div>
      </section>


      {/* FREQUENTLY ASKED QUESTIONS */}
      <section id="faq" className="bg-[#f4f7fa] px-6 py-24 text-[#101d35]">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#26c6a0]">
              Got Questions?
            </p>

            <h2 className="mt-4 text-3xl font-black md:text-5xl">
              Frequently Asked Questions
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#526174]">
              Find answers to common questions about our services,
              pricing and working with KLYRO Digital Studio.
            </p>
          </div>

          <div className="mt-12 space-y-4">
            {[
              {
                question: "How long does it take to build a website?",
                answer:
                  "Delivery time depends on the size and requirements of your project. We will discuss the expected timeline with you before work begins.",
              },
              {
                question: "How do I make payment?",
                answer:
                  "Payment arrangements will be agreed upon before your project starts. Your project requirements and payment terms will be clearly communicated.",
              },
              {
                question: "Can I request changes to my website?",
                answer:
                  "Yes. We discuss your preferred design and requirements before development. Revisions are handled according to the scope agreed for your package.",
              },
              {
                question: "Are domain and hosting included?",
                answer:
                  "Domain registration and hosting costs are charged separately where applicable. We can help you arrange the necessary services for your website.",
              },
              {
                question: "Is monthly website maintenance compulsory?",
                answer:
                  "No. Monthly maintenance is optional but strongly recommended to help keep your website updated and running smoothly.",
              },
              {
                question: "Can you manage my business social media?",
                answer:
                  "Yes. KLYRO offers social media management packages starting from ₦40,000 per month. Contact us to discuss your business needs.",
              },
              {
                question: "How do I get started?",
                answer:
                  "Simply contact us through WhatsApp or email. Tell us about your business and what you need, and we will guide you through the next steps.",
              },
            ].map((faq, index) => (
              <details
                key={index}
                className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                  <span>{faq.question}</span>
                  <span className="text-xl text-[#26c6a0] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 leading-7 text-[#526174]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-[#526174]">
              Still have questions? We are happy to help.
            </p>

            <a
              href="https://wa.me/2349131927843"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex rounded-full bg-[#26c6a0] px-8 py-4 font-bold text-[#101d35] transition hover:bg-[#20b18e]"
            >
              Chat With Us
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-[#0b1528] px-6 py-8 text-center text-sm text-slate-400">
        <p>© 2026 KLYRO Digital Studio. All rights reserved.</p>
        <p className="mt-2 text-slate-500">Build smarter. Grow faster.</p>
      </footer>
    </main>
  );
}
