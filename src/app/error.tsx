"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="container-x grid min-h-[60vh] place-items-center pt-10 text-center">
      <div>
        <h1 className="font-display text-4xl font-extrabold text-navy">Something went wrong</h1>
        <p className="mt-3 text-muted">The page failed to load. Try again, and if it keeps happening, email me.</p>
        <button type="button" onClick={reset} className="btn btn-primary mt-6">Try again</button>
      </div>
    </div>
  );
}
