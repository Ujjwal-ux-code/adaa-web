"use client";

import AdaaMark from "@/components/common/AdaaMark";

interface Props {
  onClick: () => void;
}

export default function AskAdaaButton({
  onClick,
}: Props) {
  return (
    <button
      onClick={onClick}
      className="
        flex items-center 
        rounded-full
        bg-black
        text-white
        h-12
        
        transition
        hover:scale-[1.02]
        hover:bg-neutral-900
      "
    >
      <AdaaMark size={18} />

      <span className="font-medium">
        Ask Adaa
      </span>
    </button>
  );
}