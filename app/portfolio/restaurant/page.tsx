
export default function RestaurantDemo() {
  return (
    <main className="min-h-screen bg-[#fffaf3] text-[#382719]">

      <nav className="flex items-center justify-between px-6 py-6 md:px-16">
        <h1 className="text-2xl font-black tracking-wider">
          THE TABLE.
        </h1>

        <div className="hidden gap-8 text-sm font-semibold md:flex">
          <a href="#home">Home</a>
          <a href="#menu">Our Menu</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="rounded-full bg-[#713d20] px-5 py-3 text-sm font-bold text-white">
          Book a Table
        </a>
      </nav>

      <section id="home" className="grid items-center gap-10 px-6 py-20 md:grid-cols-2 md:px-16 md:py-28">
        <div>
          <p className="font-bold uppercase tracking-[0.25em] text-[#a46a3f]">
            Welcome to The Table
          </p>

          <h2 className="mt-6 text-5xl font-black leading-tight md:text-7xl">
            Good Food.
            <span className="block text-[#a46a3f]">Great Moments.</span>
          </h2>

          <p className="mt-6 max-w-lg leading-8 text-[#806d5d]">
            Discover delicious meals, fresh ingredients and unforgettable
            dining experiences made with love.
          </p>

          <a href="#menu" className="mt-9 inline-block rounded-full bg-[#713d20] px-8 py-4 font-bold text-white">
            Explore Our Menu →
          </a>
        </div>

        <div className="flex min-h-80 items-center justify-center rounded-3xl bg-[#ead9c5] p-10 text-center">
          <div>
            <span className="text-8xl">🍽️</span>
            <p className="mt-5 text-xl font-bold">Freshly prepared. Beautifully served.</p>
          </div>
        </div>
      </section>

      <section id="menu" className="bg-white px-6 py-24 md:px-16">
        <div className="text-center">
          <p className="font-bold uppercase tracking-widest text-[#a46a3f]">
            Our Selection
          </p>
          <h2 className="mt-4 text-4xl font-black">Explore Our Menu</h2>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {[
            ["🍛", "Signature Rice", "Deliciously prepared special rice."],
            ["🍗", "Grilled Chicken", "Perfectly seasoned and grilled."],
            ["🍰", "Sweet Desserts", "A delightful finish to your meal."],
          ].map(([icon, name, description]) => (
            <article key={name} className="rounded-3xl bg-[#fffaf3] p-8 text-center shadow-sm">
              <span className="text-6xl">{icon}</span>
              <h3 className="mt-6 text-xl font-extrabold">{name}</h3>
              <p className="mt-3 text-sm leading-7 text-[#806d5d]">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="px-6 py-24 text-center md:px-16">
        <h2 className="text-4xl font-black">A Taste Worth Remembering.</h2>
        <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#806d5d]">
          At The Table, we believe every meal should be an experience.
          We bring together quality ingredients, great flavours and
          excellent hospitality.
        </p>
      </section>

      <section id="contact" className="bg-[#382719] px-6 py-20 text-center text-white">
        <h2 className="text-4xl font-black">Come Dine With Us.</h2>
        <p className="mt-5 text-[#e5d2c1]">
          We look forward to welcoming you.
        </p>
        <a href="mailto:hello@example.com?subject=Restaurant%20Enquiry"
          className="mt-8 inline-block rounded-full bg-[#ead9c5] px-8 py-4 font-bold text-[#382719]">
          Contact Us
        </a>
      </section>

      <footer className="bg-[#26190f] px-6 py-8 text-center text-sm text-white">
        © 2026 The Table. Demo website designed by KLYRO Digital Studio.
      </footer>

    </main>
  );
}
