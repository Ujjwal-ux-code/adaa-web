"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import { ExploreLook } from "./types";

interface Props {
  look: ExploreLook;
}

const heightMap = {
  small: 320,
  medium: 380,
  large: 440,
};

export default function LookCard({ look }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <Link href={`/looks/${look.slug}`} className="group block">
        <article className="overflow-hidden rounded-[28px] bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
          {/* Image */}
          <div
            className="relative overflow-hidden"
            style={{
              height: `${heightMap[look.size]}px`,
            }}
          >
            <Image
              src={look.image}
              alt={look.title}
              fill
              sizes="(max-width:768px) 100vw,
                     (max-width:1280px) 50vw,
                     33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Save Button */}
            <button
              className="
                absolute
                top-5
                right-5
                h-11
                w-11
                rounded-full
                bg-white/95
                backdrop-blur
                shadow-md
                flex
                items-center
                justify-center
                opacity-0
                group-hover:opacity-100
                transition
              "
            >
              <Heart size={18} />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-neutral-400">
                  {look.style}
                </p>

                <h3 className="mt-2 text-2xl font-serif text-neutral-900">
                  {look.title}
                </h3>

                <p className="mt-2 text-sm text-neutral-500">
                  {look.products} curated products
                </p>
              </div>

              <ArrowRight
                size={20}
                className="
                  mt-1
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                "
              />
            </div>
          </div>
        </article>
      </Link>
    </motion.div>
  );
}