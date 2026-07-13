"use client";

import { X } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
}


export default function AISidebar({
  open,
  onClose,
}: Props) {
  if (!open) return null;
  return (
    <>
      <div
        onClick={onClose}
        className={`
          fixed inset-0
          bg-black/40
          backdrop-blur-sm
          transition-all
          duration-300
          z-40

          ${
            open
              ? "opacity-100 visible"
              : "opacity-0 invisible"
          }
        `}
      />

<aside
  onClick={(e) => e.stopPropagation()}
  className={`
    fixed
    top-0
    right-0
    h-screen
    w-[430px]
    bg-white
    z-50
    shadow-2xl
    transition-transform
    ...
  `}
>

  {/* Header */}
  <div className="flex items-center justify-between border-b p-5">
    <h2 className="text-lg font-semibold">
      Ask Adaa
    </h2>

    <button onClick={onClose}>
      <X size={20} />
    </button>
  </div>

  {/* Body */}
  <div className="p-8">
    <h2 className="text-2xl font-semibold">
      Ask Adaa
    </h2>

    <p className="mt-2 text-neutral-500">
      Your personal AI stylist.
    </p>
  </div>

</aside>
    </>
  );
}