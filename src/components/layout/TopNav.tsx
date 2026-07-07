"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, User } from "lucide-react";
import SearchBar from "../ui/SearchBar";

const links = [
  "Women",
  "Men",
  "Ethnic",
  "New In",
  "Sale",
];

export default function TopNav() {
  return (
    <div className="flex h-[72px] items-center justify-between">

      {/* Logo */}

      <Link href="/">
        <Image
          src="/images/logo/adda-logo.svg"
          alt="Adaa"
          width={210}
          height={95}
          priority
        />
      </Link>

      {/* Menu */}

      <div className="hidden gap-10 lg:flex">
        {links.map((item) => (
          <button
            key={item}
            className="relative text-[15px] font-medium text-neutral-700 transition hover:text-black after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-pink-500 after:transition-all hover:after:w-full"
          >
            {item}
          </button>
        ))}
      </div>

      {/* Search */}

      <SearchBar />

      {/* Icons */}

      <div className="flex gap-5">

        <Heart
          className="cursor-pointer transition hover:scale-110 hover:text-pink-500"
          size={22}
        />

        <ShoppingBag
          className="cursor-pointer transition hover:scale-110"
          size={22}
        />

        <User
          className="cursor-pointer transition hover:scale-110"
          size={22}
        />

      </div>
    </div>
  );
}