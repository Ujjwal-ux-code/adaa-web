import { ArrowRight } from "lucide-react";

export default function HeroContent() {
  return (
    <div className="col-span-3 flex flex-col justify-center">

      <p className="text-pink-500 text-sm tracking-widest uppercase mb-4">
        ✦ Curated Fashion
      </p>

      <h1 className="text-6xl font-serif leading-tight">
        Find Your
        <br />
        <span className="text-pink-500">Adaa.</span>
      </h1>

      <p className="text-gray-500 mt-6 leading-8">
        Fashion isn't what you wear.
        <br />
        It's how the world remembers you.
      </p>

      <div className="mt-10 flex flex-col gap-4">

        <button className="bg-black text-white rounded-full py-4 px-8 flex items-center justify-center gap-3 hover:bg-neutral-800 transition">
          Explore Collection
          <ArrowRight size={18}/>
        </button>

        <button className="border rounded-full py-4 px-8 flex items-center justify-center gap-3 hover:bg-neutral-100 transition">
          Shop Now
          <ArrowRight size={18}/>
        </button>

      </div>

      <div className="flex items-center gap-4 mt-14">

        <div className="w-14 h-14 rounded-full bg-pink-100 flex items-center justify-center">
          ✦
        </div>

        <div>
          <h3 className="font-semibold text-xl">
            25K+
          </h3>

          <p className="text-gray-500">
            Looks Curated
          </p>
        </div>

      </div>

    </div>
  );
}