"use client";

import { useEffect, useState, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const CarouselSection = () => {
  // Initialize Embla Carousel
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 3000 }),
  ]); // optional autoplay;

  // State for dots
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  // Update selected slide index
  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  // Scroll functions for arrows
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  // state holding the testimonial details
  const testimonials = [
    {
      index :1,
      image: "heroBanner.jpg",
      text: " Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis odit ea dolor magni incidunt nihil eos at quaerat tempore voluptatem! Iure perspiciatis ducimus eos laudantium itaque eum architecto inventore provident.",
    },
    {
      index: 2,
      image: "heroBanner.jpg",
      text: " Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis odit ea dolor magni incidunt nihil eos at quaerat tempore voluptatem! Iure perspiciatis ducimus eos laudantium itaque eum architecto inventore provident.",
    },
    {
      index: 3,
      image: "heroBanner.jpg",
      text: " Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis odit ea dolor magni incidunt nihil eos at quaerat tempore voluptatem! Iure perspiciatis ducimus eos laudantium itaque eum architecto inventore provident.",
    },
  ];

  return (
    <section className="w-full relative py-10 px-[2rem] md:px-[3rem] mt-[4rem]">
      <h3 className="text-5xl text-center text-[#41290c] md:my-8 font-serif italic">
        What our clients say
      </h3>

      {/* Carousel */}
      <div className="embla relative md:rounded-lg" ref={emblaRef}>
        <div className="embla__container flex md:rounded-lg">
          {/* creating the testimonies */}
          {testimonials.map((testimony) => {
            return (
              // 1
              <div className="embla__slide w-full h-fit flex items-center justify-center gap-x-16 bg-[#d281ad] md:rounded-lg" key={testimony.index}>
                {/* customer Image */}
                <img
                  src= {testimony.image}
                  className="w-[22rem] h-[40vh] rounded-2xl object-cover my-[2rem]"
                  alt=""
                />
                {/* customer review */}
                <h5 className="w-[25rem] text-sm text-[#41290c] font-serif italic">
                {testimony.text}
                </h5>
              </div>
            );
          })}
    </div>
      </div>

      {/* Dots */}
      <div className="flex justify-center mt-4 gap-2">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            onClick={() => emblaApi?.scrollTo(index)}
            className={`w-3 h-3 rounded-full ${
              index === selectedIndex ? "bg-black" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default CarouselSection;
