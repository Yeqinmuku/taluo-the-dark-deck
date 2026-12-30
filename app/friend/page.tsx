"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { drawMany } from "@/lib/tarot";
export default function Friend() {
  const [name, setName] = useState("");
  const router = useRouter();
  return (
    <main className="mx-auto max-w-md px-5 py-8 text-center">
      <Link href="/" className="underline">Back to safety</Link>
      <h1 className="my-4 font-display text-4xl">FRIEND’S FATE</h1>
      <form className="flex flex-col gap-4" onSubmit={(e) => {
        e.preventDefault();
        const [d] = drawMany(1);
        router.push(`/friend/result?${new URLSearchParams({ to: name.trim(), c: d.card.id, r: d.reversed ? "1" : "0" })}`);
      }}>
        <label htmlFor="name">Name your victim</label>
        <input id="name" required pattern=".*\S.*" maxLength={24} value={name} onChange={(e) => setName(e.target.value)} className="border border-paper bg-ink p-4 text-lg" />
        <button className="btn">Seal their fate</button>
      </form>
    </main>
  );
}
