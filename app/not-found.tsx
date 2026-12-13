import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-start gap-4 p-5 sm:p-8">
      <p className="stencil text-safety text-7xl tabular-nums">404</p>
      <p className="text-paint text-lg">This page could not be found.</p>
      <Link href="/" className="plate">
        Back to About
      </Link>
    </div>
  );
}
