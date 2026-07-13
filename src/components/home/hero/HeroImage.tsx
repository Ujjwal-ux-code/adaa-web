import Image from "next/image";

export default function HeroImage() {
  return (
    <div className="col-span-5 relative h-[780px] rounded-3xl overflow-hidden">

      <Image
        src="/hero-model.png"
        alt=""
        fill
        className="object-cover"
      />

    </div>
  );
}