
import type { Metadata } from "next";
export const metadata: Metadata = {
  title:
    "Restaurant Website Design Demo in Nigeria | KLYRO Digital Studio",

  description:
    "Explore a modern restaurant website design concept by KLYRO Digital Studio. See elegant layouts, digital menus and WhatsApp reservation features for restaurants in Nigeria.",

  keywords: [
    "Restaurant Website Design Nigeria",
    "Restaurant Website Development",
    "Restaurant Website Design Demo",
    "Restaurant Web Design",
    "Restaurant Website with Online Reservations",
    "Website Design for Restaurants",
    "KLYRO Digital Studio",
  ],

  alternates: {
    canonical: "/portfolio/restaurant",
  },

  openGraph: {
    title:
      "Restaurant Website Design Demo | KLYRO Digital Studio",
    description:
      "Discover a modern restaurant website concept featuring an elegant design, digital menu and WhatsApp reservation functionality.",
    url: "https://klyro-digital-studio.vercel.app/portfolio/restaurant",
    siteName: "KLYRO Digital Studio",
    locale: "en_NG",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Restaurant Website Design Demo | KLYRO Digital Studio",
    description:
      "Explore a modern restaurant website concept designed by KLYRO Digital Studio.",
  },
};
const restaurantWhatsApp = "2349131927843";

const reservationMessage = encodeURIComponent(
  "Hello KLYRO Digital Studio! I am viewing The Table restaurant demo and would like to make a reservation enquiry."
);

const reservationLink = `https://wa.me/${restaurantWhatsApp}?text=${reservationMessage}`;

const menuItems = [
  {
    name: "Jollof Rice & Grilled Chicken",
    category: "Main Course",
    price: "₦8,500",
    description:
      "Our signature smoky jollof rice served with perfectly grilled chicken.",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=900&q=85",
  },
  {
    name: "Special Grilled Chicken",
    category: "Chef's Special",
    price: "₦12,000",
    description:
      "Juicy, seasoned grilled chicken served with fresh vegetables.",
    image:
      "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=900&q=85",
  },
  {
    name: "Chocolate Dessert",
    category: "Dessert",
    price: "₦5,000",
    description:
      "A rich chocolate dessert prepared for the perfect sweet finish.",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900&q=85",
  },
];

const testimonials = [
  {
    name: "A Happy Guest",
    role: "Illustrative demo testimonial",
    quote:
      "A welcoming atmosphere, beautiful presentation and an enjoyable dining experience.",
  },
  {
    name: "A Food Lover",
    role: "Illustrative demo testimonial",
    quote:
      "The perfect place to enjoy a lovely meal and spend quality time with friends.",
  },
  {
    name: "A Returning Guest",
    role: "Illustrative demo testimonial",
    quote:
      "A beautiful dining concept with attention to comfort, flavour and presentation.",
  },
];

export default function RestaurantDemo() {
  return (
    <main className="min-h-screen bg-[#faf8f3] text-[#29251f]">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-[#e8e1d6] bg-[#faf8f3]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
          <a href="#home" className="text-2xl font-bold tracking-[0.18em]">
            THE TABLE<span className="text-[#a66b42]">.</span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#home" className="transition hover:text-[#a66b42]">Home</a>
            <a href="#about" className="transition hover:text-[#a66b42]">About</a>
            <a href="#menu" className="transition hover:text-[#a66b42]">Our Menu</a>
            <a href="#reviews" className="transition hover:text-[#a66b42]">Reviews</a>
            <a href="#contact" className="transition hover:text-[#a66b42]">Contact</a>
          </nav>

          <a
            href={reservationLink}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-[#8b5737] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#68402a]"
          >
            Reserve a Table
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative">
        <div className="relative min-h-[620px] overflow-hidden md:min-h-[700px]">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1800&q=90"
            alt="Elegant restaurant dining experience"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/55" />

          <div className="relative mx-auto flex min-h-[620px] max-w-7xl items-center px-6 py-20 md:min-h-[700px] md:px-10">
            <div className="max-w-2xl text-white">
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-[#e7bd98]">
                Welcome to The Table
              </p>

              <h1 className="text-5xl font-semibold leading-tight md:text-7xl">
                Good Food.
                <br />
                Great Moments.
              </h1>

              <p className="mt-6 max-w-lg text-base leading-8 text-white/85 md:text-lg">
                Discover delicious meals, warm hospitality and an inviting
                atmosphere designed to make every dining experience special.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#menu"
                  className="rounded-full bg-[#a66b42] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#80502f]"
                >
                  Explore Our Menu
                </a>

                <a
                  href={reservationLink}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white px-7 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#29251f]"
                >
                  Book a Table
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro strip */}
      <section className="border-b border-[#e8e1d6] bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 text-center sm:grid-cols-3 md:px-10">
          <div>
            <p className="text-lg font-semibold">Fresh Ingredients</p>
            <p className="mt-2 text-sm text-[#777066]">Quality in every bite</p>
          </div>
          <div>
            <p className="text-lg font-semibold">Beautiful Atmosphere</p>
            <p className="mt-2 text-sm text-[#777066]">Comfort meets elegance</p>
          </div>
          <div>
            <p className="text-lg font-semibold">Memorable Moments</p>
            <p className="mt-2 text-sm text-[#777066]">Food worth sharing</p>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-2 md:px-10">
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1100&q=85"
            alt="Restaurant interior and dining tables"
            className="h-[480px] w-full rounded-sm object-cover"
          />
          <div className="absolute -bottom-6 -right-3 hidden bg-[#8b5737] px-8 py-7 text-white sm:block">
            <p className="text-3xl font-semibold">The Art</p>
            <p className="mt-1 text-sm">of dining well</p>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#a66b42]">
            Our Story
          </p>
          <h2 className="mt-5 text-4xl font-semibold leading-tight md:text-5xl">
            More Than Just a Meal
          </h2>
          <p className="mt-6 leading-8 text-[#777066]">
            At The Table, we believe good food brings people together. Our
            restaurant concept combines carefully prepared meals, welcoming
            hospitality and a relaxing atmosphere.
          </p>
          <p className="mt-4 leading-8 text-[#777066]">
            Whether you are enjoying a meal with family, catching up with
            friends or celebrating a special occasion, we want every visit
            to feel memorable.
          </p>
          <a
            href="#menu"
            className="mt-8 inline-block border-b-2 border-[#a66b42] pb-2 text-sm font-semibold text-[#8b5737]"
          >
            Discover Our Menu →
          </a>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="bg-[#f0ebe2] px-6 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#a66b42]">
              Taste the Difference
            </p>
            <h2 className="mt-4 text-4xl font-semibold md:text-5xl">
              Our Popular Menu
            </h2>
            <p className="mt-5 leading-7 text-[#777066]">
              Explore a selection of meals prepared to make every moment
              around the table special.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {menuItems.map((item) => (
              <article
                key={item.name}
                className="overflow-hidden bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>

                <div className="p-7">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#a66b42]">
                    {item.category}
                  </p>
                  <div className="mt-3 flex items-start justify-between gap-3">
                    <h3 className="text-xl font-semibold">{item.name}</h3>
                    <span className="whitespace-nowrap text-sm font-bold text-[#8b5737]">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-[#777066]">
                    {item.description}
                  </p>
                  <a
                    href={reservationLink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-block text-sm font-semibold text-[#8b5737] hover:underline"
                  >
                    Enquire on WhatsApp →
                  </a>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-[#777066]">
            Sample menu and prices for demonstration purposes only.
          </p>
        </div>
      </section>

      {/* Experience banner */}
      <section className="relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1800&q=85"
          alt="Warm restaurant dining atmosphere"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#241a13]/70" />

        <div className="relative mx-auto max-w-4xl px-6 py-28 text-center text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#e7bd98]">
            Make It Special
          </p>
          <h2 className="mt-5 text-4xl font-semibold leading-tight md:text-6xl">
            Every Table Has a Story.
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-8 text-white/80">
            Bring your favourite people together and create moments worth
            remembering over great food.
          </p>
          <a
            href={reservationLink}
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-block rounded-full bg-[#a66b42] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#80502f]"
          >
            Make a Reservation
          </a>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <div className="mb-14 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#a66b42]">
            Guest Impressions
          </p>
          <h2 className="mt-4 text-4xl font-semibold">A Place to Enjoy</h2>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {testimonials.map((review) => (
            <article
              key={review.name}
              className="border border-[#e8e1d6] bg-white p-8"
            >
              <p className="text-3xl tracking-widest text-[#a66b42]">★★★★★</p>
              <p className="mt-5 leading-8 text-[#625b51]">
                “{review.quote}”
              </p>
              <div className="mt-7 border-t border-[#eee7de] pt-5">
                <p className="font-semibold">{review.name}</p>
                <p className="mt-1 text-xs text-[#999087]">{review.role}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-[#777066]">
          Illustrative testimonials for this website demo, not verified customer reviews.
        </p>
      </section>

      {/* Contact and reservation */}
      <section id="contact" className="bg-[#2b211b] px-6 py-24 text-white md:px-10">
        <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#d5a47e]">
              Visit or Enquire
            </p>
            <h2 className="mt-5 text-4xl font-semibold leading-tight md:text-5xl">
              Your Table Is Waiting.
            </h2>
            <p className="mt-6 max-w-lg leading-8 text-white/70">
              Have a question or want to enquire about a reservation? Contact
              us through WhatsApp and we will be happy to hear from you.
            </p>

            <a
              href={reservationLink}
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-block rounded-full bg-[#a66b42] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#80502f]"
            >
              Send a WhatsApp Enquiry →
            </a>
          </div>

          <div className="border border-white/15 p-8 md:p-10">
            <h3 className="text-2xl font-semibold">Restaurant Information</h3>

            <div className="mt-8 space-y-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#d5a47e]">
                  Location
                </p>
                <p className="mt-2 text-white/80">
                  Lagos, Nigeria — sample demo location
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#d5a47e]">
                  Opening Hours
                </p>
                <p className="mt-2 leading-7 text-white/80">
                  Monday – Friday: 9:00 AM – 10:00 PM
                  <br />
                  Saturday – Sunday: 10:00 AM – 11:00 PM
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#d5a47e]">
                  Reservations
                </p>
                <p className="mt-2 text-white/80">
                  Contact us through WhatsApp to make an enquiry.
                </p>
              </div>
            </div>

            <p className="mt-8 border-t border-white/15 pt-5 text-xs leading-6 text-white/50">
              Location and opening hours are illustrative placeholders for
              this demonstration website.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1d1713] px-6 py-8 text-white/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
          <div>
            <p className="text-lg font-bold tracking-[0.18em] text-white">
              THE TABLE.
            </p>
            <p className="mt-2 text-xs">
              Good food. Great moments.
            </p>
          </div>

          <p className="text-xs">
            © 2026 The Table. Demo website.
          </p>

          <p className="text-xs">
            Website designed by{" "}
            <a
              href="https://klyro-digital-studio.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[#d5a47e] hover:underline"
            >
              KLYRO Digital Studio
            </a>
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp button */}
      <a
        href={reservationLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Send a WhatsApp enquiry"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-2xl text-white shadow-xl transition hover:scale-110"
      >
        ☎
      </a>
    </main>
  );
}
