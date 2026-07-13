"use client";

import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div
      className="
        hidden
        lg:flex

        items-center
        gap-3

        w-[270px]
        h-14

        rounded-full
        border
        border-neutral-200

        bg-white

        px-5
      "
    >
      <Search
        size={18}
        className="text-neutral-400"
      />

      <input
        type="text"
        placeholder="Search looks, brands or outfits..."
        className="
          flex-1
          bg-transparent
          outline-none

          text-sm
          placeholder:text-neutral-400
        "
      />

    </div>
  );
}