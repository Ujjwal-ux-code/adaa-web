"use client";

import TopNav from "./TopNav";

export default function Navbar() {
  return (
    <header className="sticky top-4 z-50">

      <div className="mx-auto max-w-7xl rounded-3xl border border-white/60 bg-white/80 px-8 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.08)]">

        <TopNav />

      </div>

    </header>
  );
}