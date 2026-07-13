"use client";

import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="group flex h-12 w-[360px] items-center rounded-full border border-neutral-200 bg-white px-5 transition-all duration-300 hover:border-pink-400 hover:shadow-lg focus-within:border-pink-500 focus-within:shadow-xl">
      <Search
        size={20}
        className="text-neutral-400 transition group-focus-within:text-pink-500"
      />

      <input
        type="text"
        placeholder="Search outfits, brands, creators..."
        className="ml-3 w-full bg-transparent text-sm outline-none placeholder:text-neutral-400"
      />
    </div>
  );
}