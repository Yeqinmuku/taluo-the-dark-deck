import cards from "@/data/cards.json";
export type Card = (typeof cards)[number];
export type Draw = { card: Card; reversed: boolean };
const roll = (n: number) => crypto.getRandomValues(new Uint32Array(1))[0] % n;
const KEY = "dark-deck-daily";
const today = () => new Date().toLocaleDateString("en-CA");
export function loadDaily(): (Draw & { slot: number }) | null {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? "null");
    const card = cards.find((c) => c.id === s?.id);
    return card && s.date === today() ? { card, reversed: s.reversed, slot: s.slot } : null;
  } catch { return null; }
}
export function drawDaily(slot: number) {
  const d = { card: cards[roll(cards.length)], reversed: roll(2) === 1, slot };
  try { localStorage.setItem(KEY, JSON.stringify({ date: today(), id: d.card.id, reversed: d.reversed, slot })); } catch {}
  return d;
}
export function drawMany(n: number): Draw[] {
  const pool = [...cards];
  return Array.from({ length: n }, () => ({ card: pool.splice(roll(pool.length), 1)[0], reversed: roll(2) === 1 }));
}
export const findCard = (id: string) => cards.find((c) => c.id === id);
export const meaning = (d: Draw) => (d.reversed ? d.card.reversed : d.card.upright);
