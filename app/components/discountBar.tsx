export default function DiscountBar() {
  return (
    <section className="w-full mt-[6rem]">
      {/* the card */}
      <figure className="flex items-center justify-center md:justify-start mx-[2rem] md:mx-[3rem] w-auto h-[40vh] bg-[url('/heroBanner.jpg')] bg-cover bg-blend-darken bg-[#000000cf] md:rounded-lg">
      {/* the div holding the text and button */}
        <div className="flex flex-col gap-y-4 md:gap-y-1 align-top text-center md:text-start text-[#f2d9b4] md:mx-[2rem]">
          <h3 className="md:text-4xl text-3xl font-semibold text-[#d88e34]">Special Offer</h3>
          <h3 className="md:text-4xl text-3xl mt-2 font-semibold ">Get 50% Discount</h3>
          <button className="mt-4 text-3xl md:text-xl bg-[#41290c] w-fit px-12 py-3 font-semibold border border-[#ffffff47]">Shop Now</button>
        </div>
      </figure>
    </section>
  );
}
