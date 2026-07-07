"use client";

const filters = [
  "All",
  "Men",
  "Women",
  "Old Money",
  "Streetwear",
  "Minimal",
  "Korean",
  "Luxury",
  "Ethnic",
  "Boho",
  "Retro",
];

export default function FilterBar({
  active,
  setActive,
}: {
  active: string;
  setActive: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-3 mt-12 mb-12">

      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => setActive(filter)}
          className={`
            rounded-full
            px-6
            py-3
            text-sm
            transition-all
            duration-300

            ${
              active === filter
                ? "bg-black text-white"
                : "bg-white border hover:bg-neutral-100"
            }
          `}
        >
          {filter}
        </button>
      ))}

    </div>
  );
}