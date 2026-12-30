"use client";
import Link from "next/link";
import ShareStory from "@/components/ShareStory";
import { useEffect, useState } from "react";
import TarotCard from "@/components/TarotCard";
import { drawDaily, loadDaily } from "@/lib/tarot";
export default function Daily() {
  const [draw, setDraw] = useState<ReturnType<typeof loadDaily>>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => { setDraw(loadDaily()); setReady(true); }, []);
  const r = draw && (draw.reversed ? draw.card.reversed : draw.card.upright);
  return (
    <main className="mx-auto max-w-md px-5 py-8 text-center">
      <Link href="/" className="underline">Back to safety</Link>
      <h1 className="my-4 font-display text-4xl">DAILY DOOM</h1>
      <p className="mb-6">{draw ? "Fate is sealed until midnight." : "Choose a card. Blame yourself later."}</p>
      <div className="grid grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => (
          <TarotCard key={i} label={`Card ${i + 1}`} disabled={!ready || !!draw}
            draw={draw?.slot === i ? draw : undefined} onPick={() => setDraw(drawDaily(i))} />
        ))}
      </div>
      {draw && r && (
        <section aria-live="polite" className="mt-8 text-left">
          <h2 className="text-center font-display text-3xl">{draw.card.name}</h2>
          <p className="mb-4 text-center">{draw.reversed ? "Reversed" : "Upright"}</p>
          {([["Today", r.today], ["Love", r.love], ["Career", r.career], ["Money", r.money], ["Warning", r.warning]]).map(([k, v]) => (
            <div key={k} className="border-t border-paper/30 py-3"><h3 className="font-display">{k}</h3><p>{v}</p></div>
          ))}
          <ShareStory name={draw.card.name} sign={draw.card.sign} reversed={draw.reversed} result={r.today} quote={r.warning} />
        </section>
      )}
    </main>
  );
}
