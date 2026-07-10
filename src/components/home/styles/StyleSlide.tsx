import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { StyleItem } from "./types";

interface Props {
  style: StyleItem;
}

export default function StyleSlide({ style }: Props) {
  return (
    <div
      className="overflow-hidden rounded-[40px]"
      style={{ backgroundColor: style.accent }}
    >
      <div className="grid lg:grid-cols-2 items-center gap-16 p-10">

        {/* Image */}

        <div className="flex justify-center">

          <div className="relative w-[300px] h-[450px] mx-auto rounded-3xl overflow-hidden bg-white">
            <Image
               src={style.image}
               alt={style.title}
               fill
               className="object-contain"
             />
          </div>

        </div>

        {/* Content */}

        <div>

          <p className="uppercase tracking-[0.35em] text-sm text-gray-500">
            Discover
          </p>

          <h2 className="text-5xl font-serif mt-5">
            {style.title}
          </h2>

          <p className="text-gray-600 text-lg leading-9 mt-8">
            {style.description}
          </p>

          <button className="mt-10 bg-black text-white rounded-full px-8 py-4 inline-flex items-center gap-3">

            {style.button}

            <ArrowRight size={18} />

          </button>

        </div>

      </div>
    </div>
  );
}