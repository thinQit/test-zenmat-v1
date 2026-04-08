"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-background text-foreground px-4">
      <h2 className="text-3xl font-semibold">Something went wrong.</h2>
      <button
        onClick={() => reset()}
        className="rounded-lg px-6 py-3 font-medium uppercase tracking-wide bg-primary text-primary-foreground transition-all duration-200 hover:scale-105"
      >
        Try again
      </button>
    </div>
  );
}
