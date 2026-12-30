import Link from "next/link";
import ShareStory from "@/components/ShareStory";
import { notFound } from "next/navigation";
import { findCard, meaning } from "@/lib/tarot";
import CopyLink from "./CopyLink";
export default async function Result({ searchParams }: { searchParams: Promise<{ to?: string; c?: string; r?: string }> }) {
  const { to, c, r } = await searchParams;
  const card = findCard(String(c));
  if (!card || typeof to !== "string" || !to) notFound();
  const m = meaning({ card, reversed: r === "1" });
  return (
    <main className="mx-auto max-w-md px-5 py-8 text-center">
      <h1 className="font-display text-3xl break-words">{to.slice(0, 24)}, a friend did this to you.</h1>
      <div className="frame my-6 p-8">
        <p className={`text-6xl ${r === "1" ? "rotate-180" : ""}`}>{card.sign}</p>
        <h2 className="mt-4 font-display text-2xl">{card.name}</h2>
        <p>{r === "1" ? "Reversed" : "Upright"}</p>
        <p className="mt-4">{m.today}</p><p className="mt-2">{m.warning}</p>
      </div>
      <ShareStory name={card.name} sign={card.sign} reversed={r === "1"} result={m.today} quote={m.warning} />
      <CopyLink />
      <Link href="/friend" className="mt-4 inline-block underline">Take revenge</Link>
    </main>
  );
}
