
const services = [
  {
    name: "Hair Styling",
    description: "Beautiful braids, wig installation, styling and hair transformations.",
    price: "₦15,000",
    image:
      "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Nail Care",
    description: "Elegant manicures, pedicures and creative nail designs.",
    price: "₦8,000",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Makeup",
    description: "Flawless makeup for weddings, celebrations and special occasions.",
    price: "₦20,000",
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Facial Treatment",
    description: "Refresh your skin with relaxing and rejuvenating treatments.",
    price: "₦12,000",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85",
  },
];

const gallery = [
  "photo-1522337360788-8b13dee7a37e",
  "photo-1512496015851-a90fb38ba796",
  "photo-1515377905703-c4788e51af15",
];

const whatsapp =
  "https://wa.me/2349131927843?text=Hello%20Blush%2C%20I%20would%20like%20to%20make%20a%20beauty%20appointment%20enquiry.";

export default function SalonDemo() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fffaf8] text-[#382b2b]">
      {/* NAVIGATION */}
      <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-[#eaded9] bg-[#fffaf8]/95 px-6 py-5 backdrop-blur-md md:px-16">
        <a
          href="#home"
          className="text-3xl font-black tracking-[0.2em] text-[#925c60]"
        >
          BLUSH<span className="text-[#c89a86]">.</span>
        </a>

        <div className="hidden items-center gap-9 text-sm font-semibold md:flex">
          <a href="#home" className="transition hover:text-[#b77d7e]">Home</a>
          <a href="#services" className="transition hover:text-[#b77d7e]">Services</a>
          <a href="#about" className="transition hover:text-[#b77d7e]">About</a>
          <a href="#gallery" className="transition hover:text-[#b77d7e]">Gallery</a>
          <a href="#contact" className="transition hover:text-[#b77d7e]">Contact</a>
        </div>

        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-[#925c60] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#704348] md:text-sm"
        >
          Book Appointment
        </a>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="grid min-h-[650px] items-center gap-12 px-6 py-16 md:grid-cols-2 md:px-16 md:py-24"
      >
        <div className="max-w-xl">
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#b77d7e]">
            Welcome to Blush Beauty Studio
          </p>

          <h1 className="mt-7 text-5xl font-black leading-[1.12] md:text-7xl">
            A Little
            <span className="block font-serif italic font-medium text-[#b77d7e]">
              More Beautiful.
            </span>
            A Lot More You.
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-[#81716e]">
            Experience beauty, elegance and self-care in one place.
            Discover professional beauty treatments designed to help
            you look good, feel confident and enjoy every moment.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#services"
              className="rounded-full bg-[#925c60] px-8 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#704348]"
            >
              Explore Services →
            </a>

            <a
              href="#about"
              className="rounded-full border border-[#925c60] px-8 py-4 text-sm font-bold text-[#925c60] transition hover:bg-[#f5e9e5]"
            >
              Discover Blush
            </a>
          </div>

          <div className="mt-14 flex gap-10 border-t border-[#eaded9] pt-7">
            <div>
              <p className="text-2xl font-black text-[#925c60]">Beauty</p>
              <p className="mt-1 text-xs text-[#81716e]">With elegance</p>
            </div>
            <div>
              <p className="text-2xl font-black text-[#925c60]">Care</p>
              <p className="mt-1 text-xs text-[#81716e]">With attention</p>
            </div>
            <div>
              <p className="text-2xl font-black text-[#925c60]">You</p>
              <p className="mt-1 text-xs text-[#81716e]">Always first</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-[#ead2ca]" />
          <div
            className="relative min-h-[480px] rounded-t-[180px] rounded-b-3xl bg-cover bg-center shadow-xl md:min-h-[570px]"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=90')",
            }}
          >
            <div className="absolute bottom-7 left-5 right-5 rounded-2xl bg-white/90 p-6 backdrop-blur-md md:left-8 md:right-8">
              <p className="font-serif text-2xl italic text-[#925c60]">
                Your beauty is our inspiration.
              </p>
              <p className="mt-2 text-xs uppercase tracking-widest text-[#81716e]">
                The Blush Beauty Experience
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION STRIP */}
      <section className="bg-[#925c60] px-6 py-10 text-center text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f2dcd5]">
          Beauty • Elegance • Self-care • Confidence
        </p>
        <h2 className="mt-3 font-serif text-3xl italic md:text-4xl">
          Take time to feel beautiful.
        </h2>
      </section>

      {/* SERVICES */}
      <section id="services" className="px-6 py-24 md:px-16">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#b77d7e]">
            Our Services
          </p>
          <h2 className="mt-5 text-4xl font-black md:text-5xl">
            Beauty, Tailored to You.
          </h2>
          <p className="mt-5 leading-8 text-[#81716e]">
            From everyday beauty to special occasions, discover
            services designed around your personal style.
          </p>
        </div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.name}
              className="group overflow-hidden rounded-2xl border border-[#eee0da] bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div
                className="h-64 bg-cover bg-center transition duration-500 group-hover:scale-[1.02]"
                style={{ backgroundImage: `url('${service.image}')` }}
              />

              <div className="p-6">
                <h3 className="text-xl font-extrabold">{service.name}</h3>
                <p className="mt-3 min-h-[72px] text-sm leading-7 text-[#81716e]">
                  {service.description}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-[#eee0da] pt-5">
                  <span className="text-sm font-black text-[#925c60]">
                    From {service.price}
                  </span>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-[#925c60] hover:underline"
                  >
                    Enquire →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-[#a99b97]">
          Demonstration services and prices. Not an actual salon price list.
        </p>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-[#f3e8e3] px-6 py-24 md:px-16">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <div
            className="min-h-[420px] rounded-3xl bg-cover bg-center shadow-lg"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1100&q=85')",
            }}
          />

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#b77d7e]">
              A Little About Us
            </p>
            <h2 className="mt-5 text-4xl font-black leading-tight md:text-5xl">
              Where Beauty Meets
              <span className="block font-serif italic font-medium text-[#925c60]">
                Exceptional Care.
              </span>
            </h2>
            <p className="mt-6 leading-8 text-[#81716e]">
              Blush Beauty Studio is a demonstration beauty brand
              built around the idea that everyone deserves to feel
              special. Our concept combines modern beauty services,
              elegant presentation and a welcoming atmosphere.
            </p>

            <div className="mt-8 space-y-5">
              {[
                "A welcoming beauty experience",
                "Services for different styles and occasions",
                "Convenient appointment enquiries",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#925c60] text-sm text-white">
                    ✓
                  </span>
                  <span className="text-sm font-semibold">{item}</span>
                </div>
              ))}
            </div>

            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-block rounded-full bg-[#925c60] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#704348]"
            >
              Get in Touch →
            </a>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="px-6 py-24 md:px-16">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#b77d7e]">
            Our Gallery
          </p>
          <h2 className="mt-5 text-4xl font-black">
            Beauty in Every Detail.
          </h2>
          <p className="mt-4 text-[#81716e]">
            A glimpse into the Blush beauty experience.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {gallery.map((photo, index) => (
            <div
              key={photo}
              className={`h-[360px] rounded-2xl bg-cover bg-center shadow-sm ${
                index === 1 ? "md:translate-y-8" : ""
              }`}
              style={{
                backgroundImage: `url(https://images.unsplash.com/${photo}?auto=format&fit=crop&w=900&q=85)`,
              }}
            />
          ))}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section
        id="contact"
        className="relative overflow-hidden bg-[#925c60] px-6 py-24 text-center text-white"
      >
        <div className="relative z-10 mx-auto max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#f2dcd5]">
            Your Next Beauty Experience
          </p>
          <h2 className="mt-6 font-serif text-5xl italic md:text-6xl">
            Ready for Your Glow-Up?
          </h2>
          <p className="mt-6 leading-8 text-[#f5e5df]">
            Take the first step towards your next beauty experience.
            Send us an enquiry and let us know what you have in mind.
          </p>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-block rounded-full bg-white px-9 py-4 text-sm font-black text-[#925c60] transition hover:-translate-y-1 hover:bg-[#f5e5df]"
          >
            Enquire on WhatsApp →
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#382b2b] px-6 py-12 text-center text-white">
        <h2 className="text-3xl font-black tracking-[0.2em] text-[#e4b9ae]">
          BLUSH.
        </h2>
        <p className="mt-4 text-sm text-[#d4c2bd]">
          Beauty, elegance and confidence in every detail.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-6 text-sm text-[#e7d6d1]">
          <a href="#home" className="hover:text-white">Home</a>
          <a href="#services" className="hover:text-white">Services</a>
          <a href="#about" className="hover:text-white">About</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>

        <div className="mt-9 border-t border-white/10 pt-7">
          <p className="text-xs text-[#bda9a3]">
            © 2026 Blush Beauty. Demonstration website.
          </p>
          <p className="mt-2 text-xs text-[#bda9a3]">
            Website concept by{" "}
            <a
              href="/"
              className="font-bold text-[#e4b9ae] hover:underline"
            >
              KLYRO Digital Studio
            </a>
          </p>
          <p className="mt-3 text-xs text-[#bda9a3]">
            This is a demo brand. WhatsApp enquiries are directed to KLYRO.
          </p>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Blush Beauty on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-2xl text-white shadow-xl transition hover:scale-110"
      >
        ☎
      </a>
    </main>
  );
}
