import type { Metadata } from "next";
import { Big_Shoulders_Stencil, Sarabun } from "next/font/google";
import "./globals.css";

const stencil = Big_Shoulders_Stencil({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-big-stencil",
});

const sarabun = Sarabun({
  subsets: ["latin", "thai"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sarabun",
});

export const metadata: Metadata = {
  title: "Thanawat Pakdeemai | Frontend Developer",
  description:
    "Frontend Developer specialized in React, Next.js, TypeScript and Tailwind CSS.",
  metadataBase: new URL("https://next-learn-dashboard.vercel.sh"),
  openGraph: {
    images: [
      {
        url: "https://img1.pic.in.th/images/clickbait-portfolio-2.avif",
        width: 800,
        height: 650,
        alt: "portfolio",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${stencil.variable} ${sarabun.variable}`}>
      <body>{children}</body>
    </html>
  );
}
