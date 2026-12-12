"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { assistant } from "@/lib/content";
import { btn } from "@/lib/ui";

type Msg = { me: boolean; t: string };

const keywords: [RegExp, number][] = [
  [/handle|service|practice|area|property|opinion|draft/i, 0],
  [/book|appointment|meet|schedule|call/i, 1],
  [/remind|hearing|date/i, 2],
  [/court|high court|district|sessions/i, 3],
];
const fallback = "I can only answer general questions about the firm, and I cannot give legal advice. Please request an appointment to speak with an advocate.";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([{ me: false, t: "Hello. I can answer general questions about the firm. I cannot give legal advice." }]);
  const end = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }); }, [msgs]);
  useEffect(() => {
    if (open) input.current?.focus();
    const k = (e: KeyboardEvent) => { if (e.key === "Escape" && open) { setOpen(false); toggle.current?.focus(); } };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [open]);

  const ask = (q: string) => {
    const clean = q.trim();
    if (!clean) return;
    const hit = assistant.find((a) => a.q === clean) ?? (() => { const k = keywords.find(([re]) => re.test(clean)); return k ? assistant[k[1]] : null; })();
    setMsgs((m) => [...m, { me: true, t: clean }, { me: false, t: hit ? hit.a : fallback }]);
    setText("");
  };

  return (
    <>
      <button ref={toggle} className={`${btn} fixed bottom-5 right-5 z-40 shadow-lg`} aria-expanded={open} aria-controls="chat" onClick={() => setOpen(!open)}>
        <MessageCircle className="size-5" aria-hidden /> Ask a question
      </button>
      <div id="chat" role="dialog" aria-label="Website assistant" hidden={!open} className="fixed bottom-24 right-5 z-40 w-[min(380px,calc(100vw-40px))] overflow-hidden rounded-2xl border border-line bg-white shadow-2xl">
        <div className="flex items-center justify-between bg-ink px-4 py-3 text-white">
          <div><strong className="block">Website assistant</strong><span className="text-sm text-[#d5deeb]">General questions only. Not legal advice.</span></div>
          <button aria-label="Close assistant" className="rounded p-1.5 hover:bg-white/10" onClick={() => { setOpen(false); toggle.current?.focus(); }}><X aria-hidden /></button>
        </div>
        <div className="grid max-h-72 gap-2.5 overflow-auto p-4" aria-live="polite">
          {msgs.map((m, i) => <p key={i} className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[0.95rem] leading-snug ${m.me ? "justify-self-end rounded-br-sm bg-brassl" : "rounded-bl-sm bg-mist"}`}>{m.t}</p>)}
          <div ref={end} />
        </div>
        <div className="flex flex-wrap gap-2 px-4 pb-3">
          {assistant.map((a) => (
            <button key={a.q} className="rounded-full border border-ink bg-white px-3 py-1.5 text-sm hover:bg-mist" onClick={() => ask(a.q)}>{a.q}</button>
          ))}
        </div>
        <form className="flex gap-2 border-t border-line p-3" onSubmit={(e) => { e.preventDefault(); ask(text); }}>
          <label className="sr-only" htmlFor="chat-input">Type your question</label>
          <input id="chat-input" ref={input} value={text} onChange={(e) => setText(e.target.value)} placeholder="Type your question" className="min-h-11 flex-1 rounded-md border border-[#8a97aa] px-3" />
          <button type="submit" className="grid size-11 place-items-center rounded-md bg-ink text-white" aria-label="Send question"><Send className="size-5" aria-hidden /></button>
        </form>
        <div className="border-t border-line bg-paper px-4 py-3 text-sm">
          Need an advocate? <Link href="/appointment" onClick={() => setOpen(false)} className="font-semibold text-brass underline underline-offset-4">Request an appointment</Link>
        </div>
      </div>
    </>
  );
}
