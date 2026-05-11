import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 text-center">
      <div className="max-w-md">
        <div className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
          404
        </div>
        <h1 className="mt-3 font-serif text-4xl text-white">
          Lost the trail.
        </h1>
        <p className="mt-3 text-muted-foreground">
          That page doesn&apos;t exist — or it moved. Let&apos;s get you back home.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-11 items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-black transition-colors hover:bg-white/90"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
