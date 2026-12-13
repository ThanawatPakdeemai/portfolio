import type { Metadata } from "next";
import { Roboto_Slab, Instrument_Sans } from "next/font/google";
import "./globals.css";

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  weight: ["400"], // โหลดเท่าที่ใช้จริง
  display: "swap", // กัน FOIT
  preload: true, // ค่า default แต่ใส่ชัดเจน
  fallback: ["Georgia", "serif"],
  variable: "--font-roboto-slab", // เอาไว้ใช้กับ Tailwind
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
  variable: "--font-instrument",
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
    <html
      lang="en"
      className={`${robotoSlab.variable} ${instrumentSans.variable}`}
    >
      <body>
        <a className="skip" href="#main-content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
