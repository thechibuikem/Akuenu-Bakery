export default function Hero() {
  return (
    <section
      className="bg-[url('/heroBanner.jpg')] bg-cover bg-blend-darken bg-[#0000009e]
    w-full h-[60vh] md:h-[90vh] flex flex-col justify-center items-center gap-y-12" id="Home"
    >
      <h1 className="md:text-[6rem] text-[3rem] text-[#f2d9b4] mx-8 italic font-serif text-center">
        Bite into happiness <br /> Savor the goodness
      </h1>
      <button className="bg-[#41290c] py-4 px-12 text-white font-semibold border border-[#ffffff47]">
        Get Started
      </button>
    </section>
  );
}
