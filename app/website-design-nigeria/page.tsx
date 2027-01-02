
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website Design in Nigeria | Affordable Business Websites",
  description:
    "Get professional and affordable website design in Nigeria. KLYRO Digital Studio builds responsive business websites, landing pages and portfolio websites to help businesses grow.",
  keywords: [
    "Website Design in Nigeria",
    "Affordable Website Design Nigeria",
    "Business Website Development",
    "Professional Web Design Nigeria",
    "Small Business Website Design",
  ],
  alternates: {
    canonical: "/website-design-nigeria",
  },
  openGraph: {
    title: "Website Design in Nigeria | KLYRO Digital Studio",
    description:
      "Professional and affordable websites for Nigerian businesses. Build smarter. Grow faster with KLYRO.",
    url: "https://klyro-digital-studio.vercel.app/website-design-nigeria",
    siteName: "KLYRO Digital Studio",
    locale: "en_NG",
    type: "website",
  },
};

const packages = [
  {
    name: "Starter Website",
    price: "₦75,000",
    features: [
      "Professional website design",
      "Mobile-responsive layout",
      "Essential business information",
      "Contact and WhatsApp integration",
    ],
  },
  {
    name: "Business Website",
    price: "₦150,000",
    features: [
      "Everything in Starter",
      "Multiple website pages",
      "Enhanced business presentation",
      "Contact enquiry form",
      "Basic SEO setup",
    ],
  },
  {
    name: "Growth Package",
    price: "₦250,000",
    features: [
      "Everything in Business",
      "Advanced website sections",
      "Enhanced user experience",
      "Additional business features",
      "Priority support",
    ],
  },
];

const services = [
  {
    title: "Business Websites",
    description:
      "Professional websites that introduce your business, showcase your services and build customer trust.",
  },
  {
    title: "Landing Pages",
    description:
      "Focused pages designed to promote your offers and generate customer enquiries.",
  },
  {
    title: "Portfolio Websites",
    description:
      "Showcase your work, experience and achievements through a professional online portfolio.",
  },
];

const faqs = [
  {
    question: "How much does website design cost in Nigeria?",
    answer:
      "Our packages start at ₦75,000 for a Starter Website, ₦150,000 for a Business Website and ₦250,000 for our Growth Package.",
  },
  {
    question: "How long does it take to build a website?",
    answer:
      "The timeline depends on the website size and features. We agree on a delivery schedule after understanding your requirements.",
  },
  {
    question: "Will my website work on mobile phones?",
    answer:
      "Yes. Our websites are designed to work across mobile phones, tablets and desktop computers.",
  },
  {
    question: "Can customers contact me through my website?",
    answer:
      "Yes. We can integrate WhatsApp links, contact information and enquiry forms.",
  },
  {
    question: "Do you provide website maintenance?",
    answer:
      "Yes. Optional monthly maintenance packages are available. Domain and hosting renewals are charged separately where applicable.",
  },
];

export default function WebsiteDesignNigeria() {
  return (
    <main className="min-h-screen bg-[#f4f7fa] text-[#101d35]">
      <header className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/" className="text-xl font-black">
            KLYRO<span className="text-[#26c6a0]">.</span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.25em] text-slate-500">
              Digital Studio
            </span>
          </a>

          <a
            href="/#contact-cta"
            className="rounded-full bg-[#101d35] px-5 py-3 text-sm font-bold text-white"
          >
            Contact Us
          </a>
        </nav>
      </header>

      <section className="bg-[#101d35] px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 font-bold uppercase tracking-[0.2em] text-[#26c6a0]">
            KLYRO Digital Studio
          </p>

          <h1 className="max-w-4xl text-4xl font-black leading-tight md:text-6xl">
            Professional Website Design in Nigeria for Growing Businesses
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
            Build credibility, reach more customers and grow your business
            online with modern, responsive and affordable website design
            solutions.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="https://wa.me/2349131927843?text=Hello%20KLYRO%2C%20I%20need%20a%20website%20for%20my%20business."
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#26c6a0] px-7 py-4 font-bold text-[#101d35]"
            >
              Get a Website Quote
            </a>

            <a
              href="#packages"
              className="rounded-full border border-white/30 px-7 py-4 font-bold text-white"
            >
              View Packages
            </a>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="font-bold uppercase tracking-widest text-[#26a889]">
            Our Services
          </p>

          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            Website Solutions Designed for Your Business
          </h2>

          <p className="mt-5 max-w-3xl leading-8 text-slate-600">
            Whether you are starting a business or expanding an existing
            brand, we create websites that communicate your value and make
            it easier for customers to connect with you.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.title}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
              >
                <h3 className="text-xl font-bold">{service.title}</h3>
                <p className="mt-4 leading-7 text-slate-600">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="font-bold uppercase tracking-widest text-[#26a889]">
            Why Choose KLYRO
          </p>

          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            Give Your Business a Stronger Online Presence
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Mobile-friendly website experiences",
              "Professional and modern designs",
              "WhatsApp and contact integration",
              "SEO-conscious website structure",
            ].map((benefit) => (
              <div
                key={benefit}
                className="rounded-xl bg-[#f4f7fa] p-6 font-semibold"
              >
                <span className="mb-4 block text-2xl text-[#26a889]">
                  ✓
                </span>
                {benefit}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="packages" className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-bold uppercase tracking-widest text-[#26a889]">
              Our Pricing
            </p>

            <h2 className="mt-3 text-3xl font-black md:text-4xl">
              Website Design Packages
            </h2>

            <p className="mt-4 text-slate-600">
              Choose a package that suits your business goals.
            </p>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {packages.map((item) => (
              <article
                key={item.name}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
              >
                <h3 className="text-xl font-black">{item.name}</h3>

                <p className="mt-5 text-4xl font-black text-[#26a889]">
                  {item.price}
                </p>

                <ul className="mt-7 space-y-3 text-sm text-slate-700">
                  {item.features.map((feature) => (
                    <li key={feature}>✓ {feature}</li>
                  ))}
                </ul>

                <a
                  href={`https://wa.me/2349131927843?text=${encodeURIComponent(
                    `Hello KLYRO, I am interested in the ${item.name} (${item.price}) website package.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 block rounded-full bg-[#101d35] px-5 py-4 text-center font-bold text-white"
                >
                  Choose This Package
                </a>
              </article>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-slate-500">
            Domain registration, hosting renewals and major additional
            features may be charged separately.
          </p>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-black md:text-4xl">
            Explore Our Website Portfolio
          </h2>

          <p className="mt-4 text-slate-600">
            Explore website examples created for different business categories.
          </p>

          <div className="mt-9 grid gap-5 sm:grid-cols-3">
            {[
              ["Restaurant Website", "/portfolio/restaurant"],
              ["Real Estate Website", "/portfolio/real-estate"],
              ["Salon Website", "/portfolio/salon"],
            ].map(([name, link]) => (
              <a
                key={link}
                href={link}
                className="rounded-xl border border-slate-200 p-7 font-bold transition hover:border-[#26c6a0] hover:shadow-md"
              >
                {name}
                <span className="mt-3 block text-sm font-semibold text-[#26a889]">
                  View Example →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <p className="font-bold uppercase tracking-widest text-[#26a889]">
            Frequently Asked Questions
          </p>

          <h2 className="mt-3 text-3xl font-black">
            Website Design Questions
          </h2>

          <div className="mt-9 space-y-4">
            {faqs.map((faq) => (
              <article
                key={faq.question}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <h3 className="font-bold">{faq.question}</h3>
                <p className="mt-3 leading-7 text-slate-600">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#101d35] px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-black md:text-4xl">
            Ready to Take Your Business Online?
          </h2>

          <p className="mt-5 leading-8 text-slate-300">
            Let's discuss your website needs and find the right digital
            solution for your business.
          </p>

          <a
            href="https://wa.me/2349131927843?text=Hello%20KLYRO%2C%20I%20would%20like%20to%20discuss%20a%20website%20for%20my%20business."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-full bg-[#26c6a0] px-8 py-4 font-bold text-[#101d35]"
          >
            Chat with KLYRO on WhatsApp
          </a>

          <p className="mt-5 text-sm text-slate-400">
            Email: klyrodigitalstudio@gmail.com
          </p>
        </div>
      </section>

      <footer className="bg-white px-6 py-7 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} KLYRO Digital Studio. All rights reserved.
        <a href="/" className="ml-2 font-semibold text-[#26a889]">
          Back to Home
        </a>
      </footer>
    </main>
  );
}
