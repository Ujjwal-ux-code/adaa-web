"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Search,
  Bookmark,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { Feature } from "./types";

interface Props {
  feature: Feature;
  index: number;
}

const icons = {
  search: Search,
  bookmark: Bookmark,
  shopping: ShoppingBag,
  sparkles: Sparkles,
};

export default function FeatureCard({
  feature,
  index,
}: Props) {
  const Icon =
    icons[feature.icon as keyof typeof icons];

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
      }}
      whileHover={{ y: -6 }}
      className="
        group
        overflow-hidden
        rounded-[24px]
        border
        border-neutral-200
        bg-white
        shadow-sm
        hover:shadow-xl
        transition-all
        duration-300
      "
    >
      {/* Image */}

      <div className="relative h-[180px] overflow-hidden">
        <Image
          src={feature.image}
          alt={feature.title}
          fill
          sizes="25vw"
          className="
            object-cover
            transition-transform
            duration-700
            group-hover:scale-105
          "
        />
      </div>

      {/* Content */}

      <div className="relative px-5 pb-5 pt-8">

        {/* Floating Icon */}

        <div
          className="
            absolute
            -top-6
            left-5

            h-12
            w-12

            rounded-full
            bg-white

            shadow-md

            flex
            items-center
            justify-center
          "
        >
          <Icon size={20} />
        </div>

        <p className="text-[11px] uppercase tracking-[0.3em] text-neutral-400">
          {feature.number}
        </p>

        <h3 className="mt-2 text-xl font-serif leading-tight">
          {feature.title}
        </h3>

        <p className="mt-3 text-sm leading-6 text-neutral-600">
          {feature.description}
        </p>

      </div>
    </motion.article>
  );
}