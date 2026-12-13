export interface IPortfolioData {
  imageSrc: string;
  altText: string;
  width: number;
  height: number;
  href: string;
}

export interface ICardPreviewProps extends IPortfolioData {
  priority?: boolean;
}
