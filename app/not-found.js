import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <p className="relative font-mono text-sm text-accent">404</p>
      <h1 className="relative mt-3 text-5xl font-semibold tracking-tight sm:text-7xl">Lost in the code.</h1>
      <p className="relative mt-4 max-w-md text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <Link href="/" className="relative mt-8 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg transition hover:opacity-90">
        Back to home
      </Link>
    </main>
  );
}
