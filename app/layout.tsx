import type { Metadata } from "next";
import { Bai_Jamjuree, Big_Shoulders } from "next/font/google";
import "./globals.css";

const display = Big_Shoulders({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-big-shoulders",
});

const body = Bai_Jamjuree({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-bai",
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
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
