"use client";
import Link from "next/link";
import ShareStory from "@/components/ShareStory";
import { useState } from "react";
import TarotCard from "@/components/TarotCard";
import { drawMany, meaning, Draw } from "@/lib/tarot";
const questions = ["Do they like me?", "Should I text them?", "Why am I still single?"];
const verdicts = [
  "Annoyingly promising. Try not to ruin it.",
  "There is hope, wearing a fake moustache.",
  "This is less a romance than a group project.",
  "Love is dead. The cards brought snacks to the funeral.",
];
export default function Love() {
  const [q, setQ] = useState("");
  const [draws, setDraws] = useState<Draw[]>([]);
  return (
    <main className="mx-auto max-w-md px-5 py-8 text-center">
      <Link href="/" className="underline">Back to safety</Link>
      <h1 className="my-4 font-display text-4xl">LOVE IS DEAD</h1>
      {!draws.length ? (
        <div className="flex flex-col gap-4">
          <p>Pick your poison.</p>
          {questions.map((x) => <button key={x} className="btn" onClick={() => { setQ(x); setDraws(drawMany(3)); }}>{x}</button>)}
        </div>
      ) : (
        <section aria-live="polite">
          <p className="mb-6">{q}</p>
          {["Past", "Present", "Future"].map((t, i) => (
            <div key={t} className="mb-6 grid grid-cols-[7rem_1fr] items-center gap-4 text-left">
              <TarotCard draw={draws[i]} disabled onPick={() => {}} label={t} />
              <div><h2 className="font-display text-xl">{t}</h2>
                <p>{draws[i].card.name}, {draws[i].reversed ? "reversed" : "upright"}</p>
                <p className="mt-2">{meaning(draws[i]).love}</p></div>
            </div>
          ))}
          <p className="frame p-5 font-display">{verdicts[draws.filter((d) => d.reversed).length]}</p>
          <ShareStory name={draws[2].card.name} sign={draws[2].card.sign} reversed={draws[2].reversed} result={q} quote={verdicts[draws.filter((d) => d.reversed).length]} />
          <button className="btn mt-6" onClick={() => setDraws([])}>Ask another question</button>
        </section>
      )}
    </main>
  );
}
