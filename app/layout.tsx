import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const montserrat = localFont({
  src: "./fonts/montserrat-latin.woff2",
  weight: "100 900",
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
    <html lang="en" className={montserrat.className}>
      <body>{children}</body>
    </html>
  );
}
