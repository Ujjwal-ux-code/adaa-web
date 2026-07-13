"use client";

import { useState } from "react";
import TopNav from "./TopNav";
import { AIAssistant } from "@/components/ai";

export default function Navbar() {
  const [openAI, setOpenAI] = useState(false);

  return (
    <>
      <header className="sticky top-4 z-50">
        <div className="mx-auto max-w-7xl rounded-3xl border border-white/60 bg-white/80 px-8 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,.08)]">
          <TopNav
            onOpenAI={() => setOpenAI(true)}
          />
        </div>
      </header>

      <AIAssistant
        open={openAI}
        onClose={() => setOpenAI(false)}
      />
    </>
  );
}