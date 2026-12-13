import Image from "next/image";
import { ICardPreviewProps } from "@/features/portfolio/interfaces/portfolio.interface";

const CardPreview = ({
  href,
  imageSrc,
  altText,
  width,
  height,
  priority,
}: ICardPreviewProps) => (
  <a
    className="group border-edge hover:border-yellow-primary overflow-hidden rounded-2xl border bg-neutral-950 transition-colors"
    href={href}
    target="_blank"
    rel="noopener noreferrer"
  >
    <Image
      src={imageSrc}
      alt=""
      width={width}
      height={height}
      className="aspect-video w-full object-cover object-top"
      sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, (max-width: 1440px) 30vw, 416px"
      loading={priority ? "eager" : "lazy"}
    />
    <span className="flex items-center justify-between gap-2 p-4 font-semibold">
      {altText}
      <svg
        className="text-yellow-primary"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="M5 19 19 5M5 5h14v14" />
      </svg>
      <span className="sr-only">Live preview in a new tab</span>
    </span>
  </a>
);

export default CardPreview;
