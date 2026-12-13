import Image from "next/image";
import Link from "next/link";
import EyeIcon from "@/icons/EyeIcon";
import { ICardPreviewProps } from "@/features/portfolio/interfaces/portfolio.interface";

const CardPreview = ({
  href = "https://www.google.com",
  imageSrc = "/other/Image-not-found.png",
  altText = "card-preview",
  width = 315,
  height = 220,
  priority = false,
}: ICardPreviewProps) => {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="shot"
      data-kind="product"
    >
      <Image
        src={imageSrc}
        alt={altText}
        width={width}
        height={height}
        sizes="(min-width: 60rem) 60vw, 100vw"
        priority={priority}
        fetchPriority={priority ? "high" : "auto"}
        loading={priority ? "eager" : "lazy"}
        placeholder="blur"
        blurDataURL="/other/Image-not-found.png"
      />
      <span className="shot__info">
        <EyeIcon width={24} height={24} stroke="currentColor" />
        Live Preview
      </span>
    </Link>
  );
};

export default CardPreview;
