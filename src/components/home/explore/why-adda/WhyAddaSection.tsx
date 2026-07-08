"use client";

import { motion } from "framer-motion";
import FeatureCard from "./FeatureCard";
import { features } from "./features";

export default function WhyAdaaSection() {
  return (
    <section className="max-w-7xl mx-auto px-12 ">

      {/* Header */}

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl"
      >
        <p
          className="
            uppercase
            tracking-[0.35em]
            text-sm
            text-neutral-500
          "
        >
          Why Adaa
        </p>

        <h2
          className="
            mt-4
            text-3xl
            lg:text-4xl
            font-serif
            leading-tight
          "
        >
          Fashion inspiration
          <br />
          meets effortless shopping.
        </h2>

        <p
          className="
            mt-4
            text-lg
            text-neutral-600
            leading-8
            max-w-2xl
          "
        >
          Discover complete looks, save your inspiration,
          shop every piece, and receive personalized
          recommendations—all in one beautiful experience.
        </p>
      </motion.div>

      {/* Cards */}

      <div
  className="
    mt-16
    grid
    grid-cols-1
    sm:grid-cols-2
    lg:grid-cols-4
    gap-6
  "
>
        {features.map((feature, index) => (
          <FeatureCard
            key={feature.id}
            feature={feature}
            index={index}
          />
        ))}
      </div>

      {/* Bottom Stats */}

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="
          mt-24

          grid
          grid-cols-2
          lg:grid-cols-4

          gap-6
        "
      >
        <Stat
          value="1L+"
          label="Fashion Lovers"
        />

        <Stat
          value="500+"
          label="Curated Looks"
        />

        <Stat
          value="100+"
          label="Partner Brands"
        />

        <Stat
          value="4.9★"
          label="User Rating"
        />
      </motion.div>

    </section>
  );
}

function Stat({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div
      className="
        rounded-3xl
        border
        border-neutral-200
        bg-white
        p-8
        text-center
      "
    >
      <h3
        className="
          text-4xl
          font-serif
        "
      >
        {value}
      </h3>

      <p
        className="
          mt-3
          text-neutral-500
        "
      >
        {label}
      </p>
    </div>
  );
}