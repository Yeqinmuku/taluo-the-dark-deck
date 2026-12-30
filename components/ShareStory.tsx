"use client";
import { useEffect, useState } from "react";
type Props = { name: string; sign: string; reversed: boolean; result: string; quote: string };

function wrap(g: CanvasRenderingContext2D, text: string, y: number, lh: number) {
  let line = "";
  for (const w of text.split(" ")) {
    const next = line ? `${line} ${w}` : w;
    if (line && g.measureText(next).width > 860) { g.fillText(line, 540, y); y += lh; line = w; }
    else line = next;
  }
  g.fillText(line, 540, y);
}

async function render(p: Props): Promise<Blob | null> {
  const css = getComputedStyle(document.documentElement);
  const display = css.getPropertyValue("--display") || "serif";
  const body = css.getPropertyValue("--body") || "serif";
  try { await Promise.all([document.fonts.load(`80px ${display}`), document.fonts.load(`44px ${body}`)]); } catch {}
  const c = document.createElement("canvas");
  c.width = 1080; c.height = 1920;
  const g = c.getContext("2d");
  if (!g) return null;
  const paper = "#d8c7a0";
  g.fillStyle = "#070504"; g.fillRect(0, 0, 1080, 1920);
  g.textAlign = "center"; g.strokeStyle = paper; g.lineWidth = 3;
  g.fillStyle = paper; g.font = `84px ${display}`; g.fillText("THE DARK DECK", 540, 250);
  g.fillStyle = "#7a1420"; g.fillRect(270, 330, 540, 810);
  g.strokeRect(270, 330, 540, 810); g.strokeRect(290, 350, 500, 770);
  g.save(); g.translate(540, 735); if (p.reversed) g.rotate(Math.PI);
  for (let i = 0; i < 48; i++) {
    g.rotate(Math.PI / 24); g.beginPath(); g.moveTo(0, -160);
    g.lineTo(0, i % 2 ? -200 : -235); g.stroke();
  }
  g.beginPath(); g.arc(0, 0, 145, 0, Math.PI * 2); g.stroke();
  g.fillStyle = paper; g.font = "170px serif"; g.textBaseline = "middle"; g.fillText(`${p.sign}\uFE0E`, 0, 0);
  g.textBaseline = "alphabetic"; g.font = `40px ${display}`; g.fillText(p.name, 0, 330);
  g.restore();
  g.fillStyle = paper; g.font = `40px ${body}`; wrap(g, p.result, 1220, 52);
  g.font = `56px ${display}`; wrap(g, p.quote, 1400, 72);
  g.font = `32px ${body}`; g.fillText(location.host, 540, 1710);
  return new Promise((done) => c.toBlob(done, "image/png"));
}

export default function ShareStory(p: Props) {
  const [img, setImg] = useState<{ url: string; file: File }>();
  const [msg, setMsg] = useState("Summoning your story image…");
  const { name, sign, reversed, result, quote } = p;
  useEffect(() => {
    let url = "", gone = false;
    setImg(undefined);
    render({ name, sign, reversed, result, quote }).then((blob) => {
      if (gone) return;
      if (!blob) return setMsg("Image failed. Take a screenshot instead.");
      url = URL.createObjectURL(blob);
      setImg({ url, file: new File([blob], "dark-deck.png", { type: "image/png" }) });
      setMsg("");
    });
    return () => { gone = true; if (url) URL.revokeObjectURL(url); };
  }, [name, sign, reversed, result, quote]);
  async function share() {
    if (!img) return;
    if (!navigator.canShare?.({ files: [img.file] })) return setMsg("Sharing is not supported here. Download the image instead.");
    try { await navigator.share({ files: [img.file] }); }
    catch (e) { if ((e as Error).name !== "AbortError") setMsg("Sharing failed. Download the image instead."); }
  }
  return (
    <div className="mt-8 text-center">
      <p role="status">{msg}</p>
      {img && <>
        <img src={img.url} alt={`Story image: ${name}. ${quote}`} className="mx-auto w-48 border border-paper/50" />
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <button className="btn" onClick={share}>Share</button>
          <a className="btn" href={img.url} download="dark-deck.png">Download</a>
        </div>
      </>}
    </div>
  );
}
