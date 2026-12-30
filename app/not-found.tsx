import Link from "next/link";
export default function NotFound() {
  return (
    <main className="flex min-h-[80dvh] flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="font-display text-4xl">This fate does not exist.</h1>
      <p>The link is broken. We blame Mercury.</p>
      <Link href="/" className="btn">Return home</Link>
    </main>
  );
}
