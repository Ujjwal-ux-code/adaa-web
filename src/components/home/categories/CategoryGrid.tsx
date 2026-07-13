import CategoryCard from "./CategoryCard";

export default function CategoryGrid() {
  return (
    <section className="mx-auto max-w-[1650px] px-8 py-24">

      {/* Heading */}

      <div className="mb-16 text-center">
        <p className="text-sm uppercase tracking-[6px] text-neutral-500">
          DISCOVER
        </p>

        <h2 className="mt-3 text-6xl font-serif">
          Browse Collections
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-lg text-neutral-500">
          Explore curated fashion aesthetics for every personality and occasion.
        </p>
      </div>

      {/* Hero Layout */}

      <div className="grid grid-cols-12 gap-7 h-[760px]">

  {/* Left */}
  <div className="col-span-4">
    <CategoryCard
      title="Streetwear"
      subtitle="Relaxed Essentials"
      image="/images/hero/streetwear.png"
      height="full"
    />
  </div>

  {/* Center */}
  <div className="col-span-6">
    <CategoryCard
      title="Luxury"
      subtitle="Premium Edit"
      image="/images/hero/hero-main.png"
      height="full"
    />
  </div>

  {/* Right */}
  <div className="col-span-2 flex flex-col gap-7">
    <CategoryCard
      title="Ethnic"
      subtitle="Timeless Elegance"
      image="/images/hero/ethnic.png"
      height="full"
    />

    <CategoryCard
      title="Minimal"
      subtitle="Modern Classics"
      image="/images/hero/minimal.png"
      height="full"
    />
  </div>

</div>

    </section>
  );
}