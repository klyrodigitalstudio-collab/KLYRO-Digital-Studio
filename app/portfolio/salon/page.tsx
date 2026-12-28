
const services = [
  ["💇🏽‍♀️", "Hair Styling", "Beautiful hairstyles for every occasion.", "₦15,000"],
  ["💅", "Nail Care", "Professional manicure and pedicure services.", "₦8,000"],
  ["✨", "Makeup", "Professional makeup for your special moments.", "₦20,000"],
  ["🧖🏽‍♀️", "Facial Treatment", "Relaxing skincare and beauty treatments.", "₦12,000"],
];

export default function SalonDemo() {
  return (
    <main className="min-h-screen bg-[#fff8fc] text-[#442d3d]">

      {/* NAVIGATION */}
      <nav className="flex items-center justify-between bg-white px-6 py-6 shadow-sm md:px-16">
        <h1 className="text-3xl font-black tracking-[0.2em] text-[#854d70]">
          BLUSH.
        </h1>

        <div className="hidden gap-8 text-sm font-semibold md:flex">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="rounded-full bg-[#854d70] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#693653]">
          Book Appointment
        </a>
      </nav>

      {/* HERO */}
      <section id="home" className="grid items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-16 md:py-28">
        <div>
          <p className="font-bold uppercase tracking-[0.25em] text-[#b16d96]">
            Welcome to Blush Beauty
          </p>

          <h2 className="mt-6 text-5xl font-black leading-tight md:text-7xl">
            Beauty Begins
            <span className="block text-[#b16d96]">With You.</span>
          </h2>

          <p className="mt-6 max-w-lg leading-8 text-[#856c7c]">
            Discover professional beauty treatments, stylish hair services
            and relaxing experiences designed to make you feel confident.
          </p>

          <a href="#services" className="mt-9 inline-block rounded-full bg-[#854d70] px-8 py-4 font-bold text-white transition hover:bg-[#693653]">
            Explore Our Services →
          </a>
        </div>

        <div className="flex min-h-80 items-center justify-center rounded-3xl bg-[#ead8e4] p-10 text-center">
          <div>
            <span className="text-8xl">💇🏽‍♀️</span>
            <p className="mt-5 text-xl font-bold text-[#854d70]">
              Your Beauty. Our Passion.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-white px-6 py-24 md:px-16">
        <div className="text-center">
          <p className="font-bold uppercase tracking-widest text-[#b16d96]">
            What We Offer
          </p>

          <h2 className="mt-4 text-4xl font-black">
            Our Beauty Services
          </h2>

          <p className="mt-4 text-[#856c7c]">
            Quality care and professional beauty services.
          </p>
        </div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(([icon, name, description, price]) => (
            <article key={name} className="rounded-3xl border border-[#f1dce9] bg-[#fff8fc] p-7 text-center transition hover:-translate-y-2 hover:shadow-xl">
              <span className="text-6xl">{icon}</span>

              <h3 className="mt-6 text-xl font-extrabold">
                {name}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#856c7c]">
                {description}
              </p>

              <p className="mt-5 text-lg font-black text-[#854d70]">
                From {price}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-slate-400">
          Demonstration services and prices, not an actual salon price list.
        </p>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-6 py-24 text-center md:px-16">
        <p className="font-bold uppercase tracking-widest text-[#b16d96]">
          About Blush
        </p>

        <h2 className="mt-4 text-4xl font-black">
          Confidence Looks Beautiful on You.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#856c7c]">
          Blush is a demonstration beauty brand created to showcase
          a modern salon experience, professional service presentation
          and convenient appointment enquiries.
        </p>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[#854d70] px-6 py-24 text-center text-white">
        <p className="font-bold uppercase tracking-widest text-[#f5dce9]">
          Your Next Beauty Experience
        </p>

        <h2 className="mt-5 text-4xl font-black">
          Ready for Your Glow-Up?
        </h2>

        <p className="mt-5 text-[#f5dce9]">
          Contact us to enquire about a beauty appointment.
        </p>

        <a
          href="https://wa.me/2349131927843?text=Hello%20Blush,%20I%20would%20like%20to%20make%20a%20beauty%20appointment%20enquiry."
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-block rounded-full bg-white px-8 py-4 font-bold text-[#854d70] transition hover:bg-[#f5dce9]"
        >
          Enquire on WhatsApp →
        </a>
      </section>

      <footer className="bg-[#442d3d] px-6 py-8 text-center text-sm text-white">
        © 2026 Blush Beauty. Demo website designed by KLYRO Digital Studio.
      </footer>

    </main>
  );
}
