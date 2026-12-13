export interface IPortfolioData {
  title: string;
  imageSrc: string;
  altText: string;
  width: number;
  height: number;
  href: string;
}

export interface ICardPreviewProps {
  title: string;
  href: string;
  imageSrc: string;
  altText: string;
  width: number;
  height: number;
  priority?: boolean;
}
