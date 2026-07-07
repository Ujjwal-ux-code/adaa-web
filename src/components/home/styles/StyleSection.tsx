import StyleCarousel from "./StyleCarousel";

export default function StyleSection() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-20">

      {/* Heading */}
      <div className="max-w-4xl">
        <p className="uppercase tracking-[0.35em] text-sm text-gray-500">
          Discover
        </p>

        <h2 className="mt-3 text-5xl font-serif text-[#1D2433]">
          Explore Styles
        </h2>

        <p className="mt-3 text-lg text-gray-600 leading-8">
          Find outfits that match your personality and discover curated fashion aesthetics for every occasion.
        </p>
      </div>

      {/* Carousel */}
      <StyleCarousel />

    </section>
  );
}