import Image from "next/image";

interface AdaaMarkProps {
  size?: number;
  className?: string;
}

export default function AdaaMark({
  size = 54,
  className = "",
}: AdaaMarkProps) {
  return (
    <Image
      src="/images/logo/adaa-mark.png"
      alt="Adaa"
      width={size}
      height={size}
      className={className}
      priority
    />
  );
}