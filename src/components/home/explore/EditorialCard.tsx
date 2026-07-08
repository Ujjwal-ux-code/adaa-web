"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { ExploreLook } from "./types";

interface Props {
  look: ExploreLook;
}

const heightMap = {
  small: "h-[325px]",
  medium: "h-[385px]",
  large: "h-[440px]",
};

export default function EditorialCard({ look }: Props) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="group"
    >
      <Link href={`/looks/${look.slug}`}>

        <div
          className={`
            relative
            overflow-hidden
            rounded-[24px]
            ${heightMap[look.size]}
          `}
        >
          <Image
            src={look.image}
            alt={look.title}
            fill
            className="
              object-cover
              transition-transform
              duration-700
              group-hover:scale-105
            "
            sizes="20vw"
          />

          <div
            className="
              absolute
              inset-0
              bg-gradient-to-t
              from-black/75
              via-black/10
              to-transparent
            "
          />

          <div
            className="
              absolute
              bottom-0
              left-0
              right-0
              p-6
              text-white
            "
          >
            <p className="text-xs tracking-[0.35em] uppercase opacity-80">
              {look.style}
            </p>

            <div className="flex items-center justify-between mt-2">

              <h3 className="text-2xl font-serif">
                {look.title}
              </h3>

              <ArrowUpRight
                size={20}
                className="
                  transition-transform
                  duration-300
                  group-hover:-translate-y-1
                  group-hover:translate-x-1
                "
              />

            </div>

            <p className="text-sm text-white/80 mt-2">
              {look.products} curated products
            </p>

          </div>

        </div>

      </Link>
    </motion.article>
  );
}