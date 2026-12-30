"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { Draw } from "@/lib/tarot";
const face = "frame absolute inset-0 flex flex-col items-center justify-center rounded-lg [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";
export default function TarotCard({ draw, onPick, disabled, label }: { draw?: Draw; onPick: () => void; disabled: boolean; label: string }) {
  const still = useReducedMotion();
  return (
    <button onClick={onPick} disabled={disabled} aria-label={draw ? draw.card.name : label} className="aspect-[2/3] w-full [perspective:900px]">
      <motion.span className="relative block h-full w-full [transform-style:preserve-3d]" initial={{ rotateY: 0 }}
        animate={{ rotateY: draw ? 180 : 0 }} transition={{ duration: still ? 0 : 0.9, ease: [0.6, 0, 0.2, 1] }}>
        <span className={`${face} bg-blood text-4xl`}>☾</span>
        <span className={`${face} bg-paper text-ink [transform:rotateY(180deg)]`}>
          {draw && <span className={`flex flex-col items-center gap-2 ${draw.reversed ? "rotate-180" : ""}`}>
            <span className="font-display">{draw.card.num}</span>
            <span className="text-5xl">{draw.card.sign}</span>
            <span className="font-display text-sm">{draw.card.name}</span>
          </span>}
        </span>
      </motion.span>
    </button>
  );
}
