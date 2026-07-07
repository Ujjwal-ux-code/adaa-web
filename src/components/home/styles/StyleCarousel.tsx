"use client";

import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { styles } from "./styleData";
import StyleSlide from "./StyleSlide";

export default function StyleCarousel() {

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
    },
    [
      Autoplay({
        delay: 5000,
        stopOnInteraction: false,
      }),
    ]
  );

  return (
    <div className="relative mt-5">

      <div
        className="overflow-hidden"
        ref={emblaRef}
      >

        <div className="flex">

          {styles.map((style) => (

            <div
              key={style.id}
              className="flex-[0_0_100%]"
            >
              <StyleSlide style={style} />
            </div>

          ))}

        </div>

      </div>

      {/* Left */}

      <button
        onClick={() => emblaApi?.scrollPrev()}
        className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center"
      >
        <ChevronLeft />
      </button>

      {/* Right */}

      <button
        onClick={() => emblaApi?.scrollNext()}
        className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center"
      >
        <ChevronRight />
      </button>

    </div>
  );
}