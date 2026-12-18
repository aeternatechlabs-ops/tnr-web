"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { answerFor, answerIds, assistantCopy, type AssistantLanguage } from "@/lib/assistant";
import { btn } from "@/lib/ui";

type Message = { question: string; questionLanguage: AssistantLanguage; answer: string; answerLanguage: AssistantLanguage };
const languageKey = "tnr-assistant-language";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState<AssistantLanguage>("en");
  const [text, setText] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const conversation = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const copy = assistantCopy[language];

  useEffect(() => {
    if (open && conversation.current) {
      conversation.current.scrollTop = conversation.current.scrollHeight;
    }
  }, [open, messages]);
  useEffect(() => {
    if (open) {
      if (window.matchMedia("(min-width: 640px)").matches) input.current?.focus();
      else closeButton.current?.focus();
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const openOrClose = () => {
    if (!open) {
      try {
        const saved = localStorage.getItem(languageKey);
        if (saved === "en" || saved === "kn") setLanguage(saved);
      } catch { /* Storage may be unavailable. The switch still works for this visit. */ }
    }
    setOpen(!open);
  };

  const chooseLanguage = (next: AssistantLanguage) => {
    setLanguage(next);
    try { localStorage.setItem(languageKey, next); } catch { /* Keep the in-memory choice. */ }
  };

  const ask = (question: string) => {
    const clean = question.trim();
    if (!clean) return;
    const answerId = answerFor(clean);
    setMessages((previous) => [...previous, {
      question: clean,
      questionLanguage: /[\u0C80-\u0CFF]/.test(clean) ? "kn" : "en",
      answer: answerId ? copy.questions[answerId].a : copy.fallback,
      answerLanguage: language,
    }]);
    setText("");
  };

  return (
    <>
      <button ref={toggle} type="button" className={`${btn} fixed bottom-5 right-5 z-40 shadow-lg`} aria-expanded={open} aria-controls="chat" onClick={openOrClose}>
        <MessageCircle className="size-5" aria-hidden />
        <span className="flex flex-col items-start leading-tight"><span lang="en">{assistantCopy.en.trigger}</span><span lang="kn" className="font-kn">{assistantCopy.kn.trigger}</span></span>
      </button>
      <div id="chat" role="dialog" aria-label={copy.title} lang={language} className={`fixed bottom-24 right-5 z-40 h-[min(36rem,calc(100dvh-7rem))] w-[min(420px,calc(100vw-40px))] flex-col overflow-y-auto overscroll-contain rounded-2xl border border-line bg-white shadow-2xl ${open ? "flex" : "hidden"}`}>
        <div className="shrink-0 bg-ink px-4 py-3 text-white">
          <div className="flex items-start justify-between gap-3">
            <div><strong className="block">{copy.title}</strong><span className="text-sm text-[#ead9dd]">{copy.note}</span></div>
            <button ref={closeButton} type="button" aria-label={copy.close} className="shrink-0 rounded p-1.5 hover:bg-white/10" onClick={() => { setOpen(false); toggle.current?.focus(); }}><X aria-hidden /></button>
          </div>
          <div role="group" aria-label={language === "kn" ? "ಸಹಾಯಕದ ಭಾಷೆ" : "Assistant language"} className="mt-3 flex w-fit rounded-md border border-white/45 p-0.5 text-sm">
            <button type="button" lang="en" aria-pressed={language === "en"} onClick={() => chooseLanguage("en")} className={`min-h-9 rounded px-3 ${language === "en" ? "bg-white font-semibold text-ink" : "hover:bg-white/10"}`}>English</button>
            <button type="button" lang="kn" aria-pressed={language === "kn"} onClick={() => chooseLanguage("kn")} className={`min-h-9 rounded px-3 font-kn ${language === "kn" ? "bg-white font-semibold text-ink" : "hover:bg-white/10"}`}>ಕನ್ನಡ</button>
          </div>
        </div>
        <div ref={conversation} className="grid min-h-0 flex-1 content-start gap-2.5 overflow-y-auto overscroll-contain p-4" aria-live="polite" aria-relevant="additions text">
          <p className={`max-w-[88%] rounded-2xl rounded-bl-sm bg-mist px-3.5 py-2.5 text-[0.95rem] leading-snug ${language === "kn" ? "font-kn" : ""}`}>{copy.greeting}</p>
          {messages.map((message, index) => (
            <Fragment key={index}>
              <p lang={message.questionLanguage} className={`max-w-[88%] justify-self-end rounded-2xl rounded-br-sm bg-brassl px-3.5 py-2.5 text-[0.95rem] leading-snug ${message.questionLanguage === "kn" ? "font-kn" : ""}`}>{message.question}</p>
              <p lang={message.answerLanguage} className={`max-w-[88%] rounded-2xl rounded-bl-sm bg-mist px-3.5 py-2.5 text-[0.95rem] leading-snug ${message.answerLanguage === "kn" ? "font-kn" : ""}`}>{message.answer}</p>
            </Fragment>
          ))}
        </div>
        <div className={`flex shrink-0 gap-2 overflow-x-auto overscroll-x-contain px-4 py-3 ${language === "kn" ? "font-kn" : ""}`}>
          {answerIds.map((id) => (
            <button key={id} type="button" className="shrink-0 whitespace-nowrap rounded-full border border-ink bg-white px-3 py-1.5 text-sm hover:bg-mist" onClick={() => ask(copy.questions[id].q)}>{copy.questions[id].q}</button>
          ))}
        </div>
        <form className="flex shrink-0 gap-2 border-t border-line p-3" onSubmit={(event) => { event.preventDefault(); ask(text); }}>
          <label className="sr-only" htmlFor="chat-input">{copy.input}</label>
          <input id="chat-input" ref={input} lang={language} value={text} onChange={(event) => setText(event.target.value)} placeholder={copy.input} className={`min-h-11 min-w-0 flex-1 rounded-md border border-[#9c8890] px-3 ${language === "kn" ? "font-kn" : ""}`} />
          <button type="submit" className="grid size-11 shrink-0 place-items-center rounded-md bg-ink text-white" aria-label={copy.send}><Send className="size-5" aria-hidden /></button>
        </form>
        <div className={`shrink-0 border-t border-line bg-paper px-4 py-3 text-sm ${language === "kn" ? "font-kn" : ""}`}>
          {copy.appointmentPrompt} <Link href="/appointment" onClick={() => setOpen(false)} className="font-semibold text-brass underline underline-offset-4">{copy.appointment}</Link>
          {copy.appointmentPageNote && <span className="mt-1 block text-ink2">{copy.appointmentPageNote}</span>}
        </div>
      </div>
    </>
  );
}
