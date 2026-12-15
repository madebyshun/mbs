import Image from "next/image";

/** Hand-drawn icons in `public/stickers`. */
export function PortfolioSticker({ name, className }: { name: string; className?: string }) {
  return (
    <Image
      alt=""
      src={`/stickers/${name}.svg`}
      width={64}
      height={64}
      className={className}
      draggable={false}
      unoptimized
    />
  );
}
