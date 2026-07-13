import Image from "next/image";

interface Props {
  title: string;
  subtitle: string;
  image: string;
  height: "full" | "half";
}

export default function CategoryCard({
  title,
  subtitle,
  image,
  height,
}: Props) {
  return (
    <div
      className={`group relative overflow-hidden rounded-[36px] ${
        height === "full" ? "h-full" : "flex-1"
      }`}
    >
      <Image
        src={image}
        alt={title}
        fill
        sizes="(max-width:768px)100vw,(max-width:1280px)50vw,33vw"
        className="object-cover object-right transition-transform duration-700 group-hover:scale-105"
      />

      {/* Overlay */}

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

      {/* Text */}

      <div className="absolute bottom-8 left-8 text-white">

        <p className="text-xs uppercase tracking-[5px] text-white/80">
          {subtitle}
        </p>

        <h3 className="mt-2 text-4xl font-semibold">
          {title}
        </h3>

      </div>

    </div>
  );
}