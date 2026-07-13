import Image from "next/image";

export default function Hero() {
  return (
    <section className="w-full mx-auto px-6 pt-10">
      <div className="grid grid-cols-12 gap-8 h-[620px]">

        {/* Left Card */}
        <div className="col-span-3 rounded-[36px] overflow-hidden relative">
          <Image
            src="/images/hero/streetwear.png"
            alt="Streetwear"
            fill
            className="object-cover"
          />

          <div className="absolute inset-0 bg-black/20" />

          <div className="absolute bottom-8 left-8 text-white">

            <h2 className="text-3xl font-semibold mt-2">
              Streetwear
            </h2>

          </div>
        </div>

        {/* Center Hero */}
        <div className="col-span-6 rounded-[36px] overflow-hidden relative">
          <Image
            src="/images/hero/hero-main.png"
            alt="Luxury Fashion"
            fill
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

          <div className="absolute bottom-12 left-12 text-white max-w-md">
            <p className="uppercase tracking-[0.25em] text-sm">
              Summer 2026
            </p>

            <h1 className="text-6xl font-semibold leading-tight mt-4">
              Luxury,
              <br />
              Reimagined.
            </h1>

            <p className="mt-6 text-white/80">
              Discover premium fashion curated for every mood.
            </p>

            <button className="mt-8 bg-white text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
              Shop Now
            </button>
          </div>
        </div>

        {/* Right Column */}
        <div className="col-span-3 flex flex-col gap-6 ">

          <div className="flex-1 rounded-[36px] overflow-hidden relative ">
            <Image
              src="/images/hero/ethnic.png"
              alt="Ethnic"
              fill
              className="object-contain object-center"
            />

            <div className="absolute inset-0 bg-black/20" />

            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-2xl font-semibold">
                Ethnic
              </h3>
            </div>
          </div>

          <div className="flex-1 rounded-3xl overflow-hidden relative">
            <Image
              src="/images/hero/minimal.png"
              alt="Minimal"
              fill
              className="object-cover"
            />

            <div className="absolute inset-0 bg-black/20" />

            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-2xl font-semibold">
                Minimal
              </h3>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}