import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-background text-foreground px-4">
      <h2 className="text-4xl font-semibold">Page not found</h2>
      <p className="text-muted-foreground">We couldn’t find what you were looking for.</p>
      <Link
        href="/"
        className="rounded-lg px-6 py-3 font-medium uppercase tracking-wide bg-primary text-primary-foreground transition-all duration-200 hover:scale-105"
      >
        Back to Home
      </Link>
    </div>
  );
}
