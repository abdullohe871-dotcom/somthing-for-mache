"use client";

import { useEffect } from "react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("App error boundary caught:", error);
  }, [error]);

  return (
    <div className="flex min-h-[100svh] flex-col items-center justify-center bg-cream px-6 text-center text-forest">
      <p className="font-display text-3xl uppercase tracking-tight">Something went wrong</p>
      <p className="mt-3 max-w-md text-sm text-forest/70">
        {error?.message || "A client-side error occurred while loading the page."}
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-6 rounded-full bg-matcha px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-cream transition-colors hover:bg-matcha-bright"
      >
        Try again
      </button>
    </div>
  );
}
