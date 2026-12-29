
"use client";

import { useState } from "react";

const whatsappNumber = "2349131927843";

const properties = [
  {
    id: 1,
    name: "Luxury Modern Apartment",
    location: "Lekki Phase 1, Lagos",
    price: "₦85,000,000",
    numericPrice: 85000000,
    type: "For Sale",
    category: "Apartment",
    bedrooms: 3,
    bathrooms: 3,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000&q=85",
    description:
      "A beautifully designed modern apartment featuring spacious interiors and premium finishes.",
  },
  {
    id: 2,
    name: "Contemporary Family Home",
    location: "Ajah, Lagos",
    price: "₦65,000,000",
    numericPrice: 65000000,
    type: "For Sale",
    category: "House",
    bedrooms: 4,
    bathrooms: 4,
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000&q=85",
    description:
      "A welcoming family home with elegant architecture, comfortable living spaces and a modern finish.",
  },
  {
    id: 3,
    name: "Executive Duplex",
    location: "Victoria Island, Lagos",
    price: "₦150,000,000",
    numericPrice: 150000000,
    type: "For Sale",
    category: "Duplex",
    bedrooms: 5,
    bathrooms: 5,
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000&q=85",
    description:
      "An impressive executive property offering luxury, privacy and sophisticated living.",
  },
  {
    id: 4,
    name: "Elegant City Apartment",
    location: "Ikoyi, Lagos",
    price: "₦120,000,000",
    numericPrice: 120000000,
    type: "For Sale",
    category: "Apartment",
    bedrooms: 3,
    bathrooms: 3,
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000&q=85",
    description:
      "A stylish city apartment with tasteful interiors and a comfortable modern lifestyle.",
  },
  {
    id: 5,
    name: "Premium Family Residence",
    location: "Ikeja, Lagos",
    price: "₦95,000,000",
    numericPrice: 95000000,
    type: "For Sale",
    category: "House",
    bedrooms: 4,
    bathrooms: 4,
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000&q=85",
    description:
      "A spacious residence designed for comfortable family living and entertaining.",
  },
  {
    id: 6,
    name: "Modern Luxury Duplex",
    location: "Chevron, Lekki",
    price: "₦135,000,000",
    numericPrice: 135000000,
    type: "For Sale",
    category: "Duplex",
    bedrooms: 5,
    bathrooms: 5,
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1000&q=85",
    description:
      "A contemporary duplex with generous living spaces and an attractive architectural design.",
  },
];

const services = [
  {
    number: "01",
    title: "Property Sales",
    description:
      "Explore residential properties and find a home that matches your needs.",
  },
  {
    number: "02",
    title: "Property Investment",
    description:
      "Discover property opportunities and explore potential investment options.",
  },
  {
    number: "03",
    title: "Property Consultation",
    description:
      "Get assistance understanding property options and making informed enquiries.",
  },
];

export default function RealEstateDemo() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState("All");

  const filteredProperties = properties.filter((property) => {
    const matchesSearch =
      property.name.toLowerCase().includes(search.toLowerCase()) ||
      property.location.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || property.category === category;

    const matchesPrice =
      maxPrice === "All" ||
      property.numericPrice <= Number(maxPrice);

    return matchesSearch && matchesCategory && matchesPrice;
  });

  const enquiryLink = (propertyName: string, location: string) => {
    const message = encodeURIComponent(
      `Hello Northstar Realty! I am interested in ${propertyName} located at ${location}. Please provide more information about this property.`
    );

    return `https://wa.me/${whatsappNumber}?text=${message}`;
  };

  const generalEnquiry = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello Northstar Realty! I would like to make a property enquiry. Please provide more information."
  )}`;

  return (
    <main className="min-h-screen bg-[#f5f7fa] text-[#172b45]">

      {/* NAVIGATION */}
      <nav className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
          <a href="#home" className="text-2xl font-black tracking-wider">
            NORTHSTAR<span className="text-[#26c6a0]">.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-semibold md:flex">
            <a href="#home" className="hover:text-[#159b7b]">Home</a>
            <a href="#properties" className="hover:text-[#159b7b]">Properties</a>
            <a href="#about" className="hover:text-[#159b7b]">About Us</a>
            <a href="#services" className="hover:text-[#159b7b]">Services</a>
            <a href="#contact" className="hover:text-[#159b7b]">Contact</a>
          </div>

          <a
            href={generalEnquiry}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#172b45] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#159b7b]"
          >
            Get in Touch
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800&q=90"
            alt="Beautiful luxury residential property"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[#10233b]/75" />
        </div>

        <div className="relative mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:px-10">
          <div className="text-white">
            <p className="font-bold uppercase tracking-[0.3em] text-[#26c6a0]">
              Find Your Perfect Property
            </p>

            <h1 className="mt-7 text-5xl font-black leading-tight md:text-7xl">
              Your Dream Home.
              <span className="block text-[#26c6a0]">
                Our Priority.
              </span>
            </h1>

            <p className="mt-7 max-w-lg leading-8 text-white/80">
              Discover exceptional properties, premium locations and
              exciting real estate opportunities with Northstar Realty.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#properties"
                className="rounded-full bg-[#26c6a0] px-8 py-4 font-bold text-[#172b45] transition hover:bg-white"
              >
                Explore Properties →
              </a>

              <a
                href="#about"
                className="rounded-full border border-white/70 px-8 py-4 font-bold text-white transition hover:bg-white hover:text-[#172b45]"
              >
                Learn More
              </a>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="ml-auto max-w-sm border border-white/20 bg-white/10 p-8 text-white backdrop-blur-md">
              <p className="text-sm font-semibold uppercase tracking-widest text-[#26c6a0]">
                Northstar Realty
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-snug">
                Live Better.
                <br />
                Invest Smarter.
              </h2>
              <p className="mt-5 text-sm leading-7 text-white/75">
                A modern property experience built around your lifestyle
                and ambitions.
              </p>
              <a
                href="#properties"
                className="mt-7 inline-block border-b border-[#26c6a0] pb-2 text-sm font-bold text-[#26c6a0]"
              >
                View featured listings →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PROPERTY HIGHLIGHTS */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 text-center sm:grid-cols-3 md:px-10">
          <div>
            <p className="text-3xl font-black">6+</p>
            <p className="mt-2 text-sm text-slate-500">Sample Listings</p>
          </div>
          <div>
            <p className="text-3xl font-black">3</p>
            <p className="mt-2 text-sm text-slate-500">Property Categories</p>
          </div>
          <div>
            <p className="text-3xl font-black">Lagos</p>
            <p className="mt-2 text-sm text-slate-500">Featured Location</p>
          </div>
        </div>
      </section>

      {/* PROPERTY LISTINGS */}
      <section id="properties" className="px-6 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-bold uppercase tracking-[0.25em] text-[#159b7b]">
              Discover Your Next Property
            </p>
            <h2 className="mt-4 text-4xl font-black md:text-5xl">
              Explore Our Properties
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-500">
              Browse our demonstration listings and find a property
              that matches your lifestyle and investment interests.
            </p>
          </div>

          {/* SEARCH AND FILTERS */}
          <div className="mt-12 grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-3">
            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
                Search properties
              </label>
              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search name or location..."
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#26c6a0]"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
                Property type
              </label>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#26c6a0]"
              >
                <option value="All">All Properties</option>
                <option value="Apartment">Apartments</option>
                <option value="House">Houses</option>
                <option value="Duplex">Duplexes</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
                Maximum price
              </label>
              <select
                value={maxPrice}
                onChange={(event) => setMaxPrice(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#26c6a0]"
              >
                <option value="All">Any Price</option>
                <option value="70000000">₦70 Million</option>
                <option value="90000000">₦90 Million</option>
                <option value="120000000">₦120 Million</option>
              </select>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-600">
              {filteredProperties.length} properties found
            </p>

            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
                setMaxPrice("All");
              }}
              className="text-sm font-bold text-[#159b7b] hover:underline"
            >
              Clear filters
            </button>
          </div>

          {/* PROPERTY CARDS */}
          <div className="mt-7 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProperties.map((property) => (
              <article
                key={property.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-[#26c6a0] px-4 py-2 text-xs font-bold text-[#172b45]">
                    {property.type}
                  </span>
                </div>

                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#159b7b]">
                    {property.category}
                  </p>

                  <h3 className="mt-3 text-xl font-extrabold">
                    {property.name}
                  </h3>

                  <p className="mt-3 text-sm text-slate-500">
                    📍 {property.location}
                  </p>

                  <div className="mt-5 flex gap-5 border-y border-slate-100 py-4 text-xs font-semibold text-slate-500">
                    <span>🛏 {property.bedrooms} Bedrooms</span>
                    <span>🛁 {property.bathrooms} Bathrooms</span>
                  </div>

                  <p className="mt-5 text-2xl font-black">
                    {property.price}
                  </p>

                  <p className="mt-4 text-sm leading-7 text-slate-500">
                    {property.description}
                  </p>

                  <a
                    href={enquiryLink(property.name, property.location)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 block rounded-full bg-[#172b45] px-5 py-4 text-center text-sm font-bold text-white transition hover:bg-[#159b7b]"
                  >
                    Enquire About Property →
                  </a>
                </div>
              </article>
            ))}
          </div>

          {filteredProperties.length === 0 && (
            <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <h3 className="text-xl font-bold">No properties found</h3>
              <p className="mt-3 text-sm text-slate-500">
                Try another search term or change your filters.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                  setMaxPrice("All");
                }}
                className="mt-6 rounded-full bg-[#172b45] px-6 py-3 text-sm font-bold text-white"
              >
                Reset Search
              </button>
            </div>
          )}

          <p className="mt-10 text-center text-xs leading-6 text-slate-400">
            All properties, photographs, prices and descriptions are
            illustrative demonstration content, not actual property offers.
          </p>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-white px-6 py-24 md:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-[0.25em] text-[#159b7b]">
              About Northstar
            </p>

            <h2 className="mt-5 text-4xl font-black leading-tight md:text-5xl">
              Property Solutions.
              <span className="block text-[#159b7b]">
                A Better Experience.
              </span>
            </h2>

            <p className="mt-7 leading-8 text-slate-600">
              Northstar Realty is a demonstration real estate brand
              created to showcase a modern and professional online
              property experience.
            </p>

            <p className="mt-5 leading-8 text-slate-600">
              From exploring property listings to making enquiries,
              our website concept demonstrates how a real estate
              business can present its properties and connect with
              prospective customers online.
            </p>

            <a
              href="#contact"
              className="mt-8 inline-block rounded-full bg-[#172b45] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#159b7b]"
            >
              Talk to Our Team →
            </a>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=85"
              alt="Modern luxury residential interior"
              className="h-[450px] w-full rounded-2xl object-cover"
            />
            <div className="absolute -bottom-5 -left-3 bg-[#26c6a0] p-7 text-[#172b45] shadow-lg sm:-left-6">
              <p className="text-2xl font-black">NORTHSTAR.</p>
              <p className="mt-1 text-xs font-semibold">
                Live Better. Invest Smarter.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="px-6 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-bold uppercase tracking-[0.25em] text-[#159b7b]">
              What We Offer
            </p>
            <h2 className="mt-4 text-4xl font-black">
              Our Real Estate Services
            </h2>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="rounded-2xl border border-slate-200 bg-white p-8 transition hover:-translate-y-2 hover:shadow-xl"
              >
                <p className="text-4xl font-black text-[#26c6a0]">
                  {service.number}
                </p>
                <h3 className="mt-7 text-xl font-extrabold">
                  {service.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-500">
                  {service.description}
                </p>
                <a
                  href={generalEnquiry}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-block text-sm font-bold text-[#159b7b] hover:underline"
                >
                  Make an enquiry →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[#172b45] px-6 py-24 text-center text-white md:px-10">
        <div className="mx-auto max-w-3xl">
          <p className="font-bold uppercase tracking-[0.25em] text-[#26c6a0]">
            Let's Get Started
          </p>

          <h2 className="mt-5 text-4xl font-black leading-tight md:text-5xl">
            Let's Find Your Next Property.
          </h2>

          <p className="mt-6 leading-8 text-slate-300">
            Have a property in mind? Send us an enquiry and discover
            how a professional real estate experience can begin.
          </p>

          <a
            href={generalEnquiry}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-block rounded-full bg-[#26c6a0] px-9 py-4 font-bold text-[#172b45] transition hover:bg-white"
          >
            Contact Us on WhatsApp →
          </a>

          <p className="mt-5 text-xs text-slate-400">
            WhatsApp enquiries in this demo are routed to KLYRO Digital Studio.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0b1528] px-6 py-10 text-center text-sm text-slate-400">
        <a href="#home" className="text-2xl font-black tracking-wider text-white">
          NORTHSTAR<span className="text-[#26c6a0]">.</span>
        </a>

        <p className="mt-3 text-xs">
          Your Dream Home. Our Priority.
        </p>

        <div className="my-7 border-t border-white/10" />

        <p className="text-xs">
          © 2026 Northstar Realty. Demonstration website.
        </p>

        <p className="mt-3 text-xs">
          Website designed by{" "}
          <a
            href="https://klyro-digital-studio.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#26c6a0] hover:underline"
          >
            KLYRO Digital Studio
          </a>
        </p>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href={generalEnquiry}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Northstar Realty on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-2xl text-white shadow-xl transition hover:scale-110"
      >
        ☎
      </a>
    </main>
  );
}
