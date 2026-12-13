import Image from "next/image";
import { ICardPreviewProps } from "@/features/portfolio/interfaces/portfolio.interface";

const CardPreview = ({
  title,
  href,
  imageSrc,
  altText,
  width,
  height,
  priority = false,
}: ICardPreviewProps) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="display-tray group"
    >
      <div className="display-glass">
        <Image
          src={imageSrc}
          alt={altText}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="display-tag">
        <div className="min-w-0">
          <h3 className="font-display text-parchment group-hover:text-gold-bright text-2xl leading-tight font-bold tracking-[0.02em] transition-colors">
            {title}
          </h3>
          <p className="text-parchment-dim truncate text-sm">
            {new URL(href).host}
          </p>
        </div>
        <span className="text-gold group-hover:text-gold-bright flex items-center gap-1.5 text-sm font-semibold tracking-[0.08em] uppercase transition-colors">
          Open
          <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M7 17 17 7M9 7h8v8"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="sr-only">(opens in a new tab)</span>
        </span>
      </div>
    </a>
  );
};

export default CardPreview;
