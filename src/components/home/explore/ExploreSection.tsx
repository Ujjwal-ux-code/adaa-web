"use client";

import { useState } from "react";
import FilterBar from "./FilterBar";
import EditorialGrid from "./EditorialGrid";
import { looks } from "./exploreData";

export default function ExploreSection() {
  const [active, setActive] = useState("All");

  const filteredLooks =
    active === "All"
      ? looks
      : looks.filter(
          (look) =>
            look.style === active ||
            look.gender === active.toLowerCase()
        );

  return (
    <section className="max-w-[1650px] mx-auto px-8 py-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <div>
          <p className="uppercase tracking-[0.35em] text-sm text-neutral-500">
            Discover
          </p>

          <h2 className="mt-4 text-5xl md:text-6xl font-serif text-neutral-900">
            Explore Looks
          </h2>

          <p className="mt-5 max-w-2xl text-lg text-neutral-600">
            Browse complete outfits curated for every style and discover
            inspiration for every occasion.
          </p>
        </div>

        <button className="hidden md:flex items-center gap-2 text-base font-medium hover:gap-3 transition-all">
          View All
          <span>→</span>
        </button>
      </div>

      {/* Filters */}
      <div className="mt-14">
        <FilterBar
          active={active}
          setActive={setActive}
        />
      </div>

      {/* Masonry Grid */}
      <div className="mt-14">
        <EditorialGrid looks={filteredLooks} />
      </div>
    </section>
  );
}