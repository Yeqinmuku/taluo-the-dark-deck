import Link from "next/link";
const modes = [
  { name: "DAILY DOOM", text: "One card. One day. No refunds.", href: "/daily" },
  { name: "LOVE IS DEAD", text: "Three cards for your situationship.", href: "/love" },
  { name: "THE UNKNOWN", text: "Something is typing…", href: "/unknown" },
  { name: "FRIEND’S FATE", text: "Ruin a friendship, politely.", href: "/friend" },
];
export default function Home() {
  return (
    <main className="mx-auto max-w-xl px-6 py-12 text-center">
      <header className="flex min-h-[60dvh] flex-col items-center justify-center gap-6">
        <h1 className="font-display text-6xl leading-tight sm:text-7xl">THE DARK DECK</h1>
        <p className="tracking-widest">THE UNIVERSE HAS A BAD SENSE OF HUMOR.</p>
        <Link href="/daily" className="btn">REVEAL MY FATE</Link>
      </header>
      <ul className="divide-y divide-paper/30 border-y border-paper/30 text-left">
        {modes.map((m) => {
          const inner = (<>
            <span className="block font-display text-2xl">{m.name}</span>
            <span className="block">{m.text}</span>
          </>);
          return <li key={m.name}><Link href={m.href} className="block py-5 underline-offset-4 hover:underline">{inner}</Link></li>;
        })}
      </ul>
      <footer className="pt-8 text-base opacity-70">For entertainment only. Please do not text your ex because of a JPEG.</footer>
    </main>
  );
}
