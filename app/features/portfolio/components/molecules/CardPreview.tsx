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
      className="project block"
    >
      <span className="tape" aria-hidden="true" />
      <div className="aspect-[315/220] overflow-hidden">
        <Image
          src={imageSrc}
          alt={altText}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="pt-3">
        <div className="flex items-start justify-between gap-3">
          <h3 className="project-name stencil text-paint text-[1.75rem] transition-colors">
            {title}
          </h3>
          <span className="status">Live</span>
        </div>
        <div className="spec-row mt-3">
          <span className="spec-label">
            Site
            <span lang="th" className="block tracking-normal normal-case">
              เว็บไซต์
            </span>
          </span>
          <span className="spec-value flex items-center justify-between gap-2">
            <span className="truncate">{new URL(href).host}</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="text-amber shrink-0"
            >
              <path
                d="M7 17 17 7M9 7h8v8"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="square"
              />
            </svg>
          </span>
        </div>
        <span className="sr-only">(opens in a new tab)</span>
      </div>
    </a>
  );
};

export default CardPreview;
