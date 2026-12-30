"use client";
import { useState } from "react";
export default function CopyLink() {
  const [msg, setMsg] = useState("");
  return (<>
    <button className="btn mt-6" onClick={async () => {
      try { await navigator.clipboard.writeText(location.href); setMsg("Link copied. Send it and run."); }
      catch { setMsg(`Copy this link: ${location.href}`); }
    }}>Copy link</button>
    <p role="status" className="mt-3 break-all">{msg}</p>
  </>);
}
