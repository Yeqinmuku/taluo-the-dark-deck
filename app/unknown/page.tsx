"use client";
import Link from "next/link";
import ShareStory from "@/components/ShareStory";
import { motion, MotionConfig } from "framer-motion";
import { useEffect, useState } from "react";
import TarotCard from "@/components/TarotCard";
import { drawMany, Draw } from "@/lib/tarot";
const omens = ["Did you hear that?", "It knows your screen time.", "Something is standing behind your deadlines.", "Do not turn around.", "It is reaching for you…"];
const endings = ["It was your unpaid subscription. It renews at midnight.", "The ghost only wanted the wifi password.", "A demon read your drafts and left, visibly shaken.", "It was your mum. Call her back."];
export default function Unknown() {
  const [step, setStep] = useState(-1);
  const [draw, setDraw] = useState<Draw>();
  const [end, setEnd] = useState("");
  useEffect(() => {
    if (step < 0 || step >= omens.length) return;
    const t = setTimeout(() => setStep(step + 1), 2200);
    return () => clearTimeout(t);
  }, [step]);
  const start = () => { setDraw(drawMany(1)[0]); setEnd(endings[Math.floor(Math.random() * endings.length)]); setStep(0); };
  const done = step >= omens.length;
  return (
    <MotionConfig reducedMotion="user">
      <main className="flex min-h-[100dvh] flex-col items-center justify-center gap-8 bg-black px-6 py-8 text-center">
        <Link href="/" className="underline">Flee</Link>
        <h1 className="font-display text-4xl text-blood [text-shadow:0_0_18px_#7a1420]">THE UNKNOWN</h1>
        {step < 0 ? <button className="btn" onClick={start}>Open the door</button> : done ? (<>
          <div className="w-40"><TarotCard draw={draw} disabled onPick={() => {}} label="Omen" /></div>
          <p className="text-2xl" aria-live="polite">{end}</p>
          {draw && <ShareStory name={draw.card.name} sign={draw.card.sign} reversed={draw.reversed} result="I opened the door." quote={end} />}
          <button className="btn" onClick={start}>Disturb it again</button>
        </>) : (
          <motion.p key={step} aria-live="polite" className="min-h-24 text-3xl"
            initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: [-8, 6, -3, 0] }} transition={{ duration: 1 }}>{omens[step]}</motion.p>
        )}
      </main>
    </MotionConfig>
  );
}
