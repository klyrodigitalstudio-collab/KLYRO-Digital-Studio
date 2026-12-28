
const properties = [
  {
    name: "Luxury Modern Apartment",
    location: "Lekki Phase 1, Lagos",
    price: "₦85,000,000",
    icon: "🏢",
    type: "For Sale",
  },
  {
    name: "Contemporary Family Home",
    location: "Ajah, Lagos",
    price: "₦65,000,000",
    icon: "🏡",
    type: "For Sale",
  },
  {
    name: "Executive Duplex",
    location: "Victoria Island, Lagos",
    price: "₦150,000,000",
    icon: "🏘️",
    type: "For Sale",
  },
];

export default function RealEstateDemo() {
  return (
    <main className="min-h-screen bg-[#f5f7fa] text-[#172b45]">

      {/* NAVIGATION */}
      <nav className="flex items-center justify-between bg-white px-6 py-6 shadow-sm md:px-16">
        <h1 className="text-2xl font-black tracking-wider">
          NORTHSTAR<span className="text-[#26c6a0]">.</span>
        </h1>

        <div className="hidden gap-8 text-sm font-semibold md:flex">
          <a href="#home">Home</a>
          <a href="#properties">Properties</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="rounded-full bg-[#172b45] px-5 py-3 text-sm font-bold text-white">
          Get in Touch
        </a>
      </nav>

      {/* HERO */}
      <section id="home" className="grid items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-16 md:py-28">
        <div>
          <p className="font-bold uppercase tracking-[0.25em] text-[#159b7b]">
            Find Your Perfect Property
          </p>

          <h2 className="mt-6 text-5xl font-black leading-tight md:text-7xl">
            Your Dream Home.
            <span className="block text-[#159b7b]">Our Priority.</span>
          </h2>

          <p className="mt-6 max-w-lg leading-8 text-slate-600">
            Discover exceptional properties, premium locations and
            investment opportunities with Northstar Realty.
          </p>

          <a href="#properties" className="mt-9 inline-block rounded-full bg-[#172b45] px-8 py-4 font-bold text-white transition hover:bg-[#159b7b]">
            Explore Properties →
          </a>
        </div>

        <div className="flex min-h-80 items-center justify-center rounded-3xl bg-[#c9d9e8] p-10 text-center">
          <div>
            <span className="text-8xl">🏙️</span>
            <p className="mt-5 text-xl font-bold">Live Better. Invest Smarter.</p>
          </div>
        </div>
      </section>

      {/* PROPERTY LISTINGS */}
      <section id="properties" className="bg-white px-6 py-24 md:px-16">
        <div className="text-center">
          <p className="font-bold uppercase tracking-widest text-[#159b7b]">
            Featured Listings
          </p>
          <h2 className="mt-4 text-4xl font-black">
            Explore Our Properties
          </h2>
          <p className="mt-4 text-slate-500">
            Find a property that matches your lifestyle and investment goals.
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {properties.map((property) => (
            <article key={property.name} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl">

              <div className="flex h-52 items-center justify-center bg-[#e4edf5]">
                <span className="text-7xl">{property.icon}</span>
              </div>

              <div className="p-7">
                <span className="rounded-full bg-[#d9f7ee] px-3 py-2 text-xs font-bold text-[#08785c]">
                  {property.type}
                </span>

                <h3 className="mt-5 text-xl font-extrabold">
                  {property.name}
                </h3>

                <p className="mt-3 text-sm text-slate-500">
                  📍 {property.location}
                </p>

                <p className="mt-5 text-2xl font-black">
                  {property.price}
                </p>

                <a
                  href={`https://wa.me/2349131927843?text=${encodeURIComponent(
                    `Hello, I am interested in ${property.name} at ${property.location}. Please provide more information.`
                  )}`}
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

        <p className="mt-10 text-center text-xs text-slate-400">
          Demonstration listings and indicative prices. Not actual property offers.
        </p>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-6 py-24 text-center md:px-16">
        <p className="font-bold uppercase tracking-widest text-[#159b7b]">
          About Northstar
        </p>

        <h2 className="mt-4 text-4xl font-black">
          Property Solutions You Can Trust.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-600">
          Northstar is a demonstration real estate brand designed to
          showcase modern property presentation, customer enquiries
          and professional digital experiences.
        </p>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[#172b45] px-6 py-24 text-center text-white">
        <h2 className="text-4xl font-black">
          Let's Find Your Next Property.
        </h2>

        <p className="mt-5 text-slate-300">
          Contact our demonstration sales team to explore property opportunities.
        </p>

        <a
          href="https://wa.me/2349131927843?text=Hello%20Northstar,%20I%20would%20like%20to%20make%20a%20property%20enquiry."
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-block rounded-full bg-[#26c6a0] px-8 py-4 font-bold text-[#172b45] transition hover:bg-white"
        >
          Contact Us on WhatsApp →
        </a>
      </section>

      <footer className="bg-[#0b1528] px-6 py-8 text-center text-sm text-slate-400">
        © 2026 Northstar Realty. Demo website designed by KLYRO Digital Studio.
      </footer>

    </main>
  );
}
