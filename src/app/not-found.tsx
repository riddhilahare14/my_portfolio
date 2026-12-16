import Link from "next/link";
import { Sparkle } from "@/components/decor";

export default function NotFound() {
  return (
    <div className="container-x grid min-h-[60vh] place-items-center pt-10 text-center">
      <div>
        <Sparkle className="mx-auto" size={32} />
        <h1 className="mt-4 font-display text-6xl font-extrabold text-navy">404</h1>
        <p className="mt-3 text-muted">That page doesn&apos;t exist. It may have moved.</p>
        <Link href="/" className="btn btn-primary mt-6">Back to home</Link>
      </div>
    </div>
  );
}
