import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-start gap-4 p-5 sm:p-8">
      <p className="font-display text-gold-bright text-6xl leading-none font-extrabold tabular-nums">
        404
      </p>
      <p className="text-parchment text-lg">This page could not be found.</p>
      <Link href="/" className="btn-gold">
        Back to About
      </Link>
    </div>
  );
}
