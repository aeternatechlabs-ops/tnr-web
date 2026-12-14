"use client";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Bell, CalendarDays, Check, ChevronLeft, ChevronRight, FileText, Layers, Pause, Phone, Play, Scale, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import highCourt from "@/public/images/hero/high-court.jpg";
import chambers from "@/public/images/hero/chambers.jpg";
import library from "@/public/images/hero/library.jpg";
import consultation from "@/public/images/hero/consultation.jpg";
import advocate from "@/public/images/hero/advocate.jpg";
import vidhanaSoudha from "@/public/images/hero/vidhana-soudha.jpg";
import { firm } from "@/lib/site";
import { wrap } from "@/lib/ui";

type Slide = {
  src: StaticImageData;
  alt: string;
  label: string;
  pos: string;
  lang: "en" | "kn";
  eyebrow: string;
  title: string;
  lead: string;
  points: { icon: LucideIcon; t: string }[];
  book: string;
};

const slides: Slide[] = [
  {
    src: highCourt,
    alt: "The Karnataka High Court building in Bangalore, red Indo-Saracenic facade with a pedimented portico",
    label: "Karnataka High Court, Bangalore",
    pos: "50% 45%",
    lang: "en",
    eyebrow: "Bangalore · Karnataka High Court",
    title: "Property & Legal Experts in Bangalore",
    lead: "Property litigation, legal opinions and drafting, from the lower courts to the Karnataka High Court.",
    points: [
      { icon: Scale, t: "Property litigation and title disputes" },
      { icon: Layers, t: "Legal opinions and document drafting" },
      { icon: Check, t: "Corporate contracts and agreements" },
    ],
    book: "Book an appointment",
  },
  {
    src: consultation,
    alt: "An advocate in a dark jacket sits at a desk and listens to two clients who face him, with a Lady Justice statue and documents on the desk",
    label: "Your first meeting with an advocate",
    pos: "78% 50%",
    lang: "en",
    eyebrow: "Consultation",
    title: "Tell us your problem. An advocate will listen first.",
    lead: "Your first meeting is a conversation. We hear the whole story, explain your options in plain words and agree the next step with you.",
    points: [
      { icon: UserRound, t: "Meet the advocate who will handle your matter" },
      { icon: FileText, t: "Bring your papers, we read every page" },
      { icon: Check, t: "Clear options before any decision" },
    ],
    book: "Book a consultation",
  },
  {
    src: chambers,
    alt: "An advocate seated at a desk with case files, a bronze Lady Justice statue and legal papers",
    label: "One advocate for every matter",
    pos: "70% 50%",
    lang: "en",
    eyebrow: "Advocates and legal consultants",
    title: "Clear advice from an advocate who stays on your file",
    lead: "Each matter has one advocate responsible for it. We explain every step and every document in plain words.",
    points: [
      { icon: UserRound, t: "One advocate assigned to each matter" },
      { icon: Bell, t: "Three reminders for every hearing date" },
      { icon: FileText, t: "Plain-language explanations before you sign" },
    ],
    book: "Book an appointment",
  },
  {
    src: advocate,
    alt: "A woman advocate in a black suit stands at a desk reading case papers, with a bronze Lady Justice statue beside her",
    label: "Prepared for every hearing",
    pos: "72% 50%",
    lang: "en",
    eyebrow: "Court representation",
    title: "Prepared for every hearing, from first filing to final order",
    lead: "Your advocate studies the file before each date, appears for you and tells you what happened and what comes next.",
    points: [
      { icon: Scale, t: "Appearances from lower courts to the High Court" },
      { icon: Bell, t: "Reminders on the day, the next day and 48 hours before" },
      { icon: FileText, t: "A note to you after every hearing" },
    ],
    book: "Book an appointment",
  },
  {
    src: library,
    alt: "A long law library with bookshelves and marble busts, the research behind a legal opinion",
    label: "Opinions · Drafting · Research",
    pos: "25% 50%",
    lang: "en",
    eyebrow: "Legal opinion and drafting",
    title: "Opinions and documents, read and reviewed by an advocate",
    lead: "Before you buy, sell, lend or sign, an advocate reads the papers and tells you in writing what they show.",
    points: [
      { icon: Scale, t: "Title opinions and due-diligence notes" },
      { icon: FileText, t: "Sale deeds, wills and powers of attorney" },
      { icon: Layers, t: "Shareholder and service agreements" },
    ],
    book: "Book an appointment",
  },
  {
    src: vidhanaSoudha,
    alt: "Vidhana Soudha, the Karnataka state legislature in Bangalore, seen straight on under a blue sky with the central dome and portico",
    label: "ವಿಧಾನ ಸೌಧ · ಬೆಂಗಳೂರು",
    pos: "50% 40%",
    lang: "kn",
    eyebrow: "ಬೆಂಗಳೂರು · ಕರ್ನಾಟಕ ಉಚ್ಚ ನ್ಯಾಯಾಲಯ",
    title: "ಬೆಂಗಳೂರಿನ ಆಸ್ತಿ ಮತ್ತು ಕಾನೂನು ತಜ್ಞರು",
    lead: "ಆಸ್ತಿ ವ್ಯಾಜ್ಯ, ಕಾನೂನು ಅಭಿಪ್ರಾಯ ಮತ್ತು ದಾಖಲೆ ರಚನೆ. ಕೆಳ ನ್ಯಾಯಾಲಯಗಳಿಂದ ಕರ್ನಾಟಕ ಉಚ್ಚ ನ್ಯಾಯಾಲಯದವರೆಗೆ ನಿಮ್ಮೊಂದಿಗೆ.",
    points: [
      { icon: Scale, t: "ಆಸ್ತಿ ವ್ಯಾಜ್ಯ ಮತ್ತು ಹಕ್ಕು ವಿವಾದಗಳು" },
      { icon: Layers, t: "ಕಾನೂನು ಅಭಿಪ್ರಾಯ ಮತ್ತು ದಾಖಲೆ ರಚನೆ" },
      { icon: Bell, t: "ವಿಚಾರಣೆ ದಿನಾಂಕದ ಜ್ಞಾಪನೆ" },
    ],
    book: "ಭೇಟಿಗೆ ಸಮಯ ಕಾಯ್ದಿರಿಸಿ",
  },
];

const INTERVAL = 6500;
const query = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (cb: () => void) => {
  const m = window.matchMedia(query);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduced = useSyncExternalStore(subscribeMotion, () => window.matchMedia(query).matches, () => false);

  useEffect(() => {
    if (reduced || paused || hovered || focused) return;
    const t = setTimeout(() => setCurrent((c) => (c + 1) % slides.length), INTERVAL);
    return () => clearTimeout(t);
  }, [current, paused, hovered, focused, reduced]);

  const go = (i: number) => setCurrent((i + slides.length) % slides.length);
  const slide = slides[current];
  const kn = slide.lang === "kn";
  const arrow = "absolute top-1/2 z-20 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/20 text-white ring-1 ring-white/50 backdrop-blur transition hover:bg-white hover:text-ink md:grid";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured"
      className="relative isolate flex min-h-[640px] items-center overflow-hidden bg-stone-900 text-white md:min-h-[calc(100svh-7.5rem)]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      {slides.map((s, i) => (
        <div
          key={s.label}
          aria-hidden={i !== current}
          className={`absolute inset-0 -z-20 transition-opacity duration-1000 ${i === current ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={s.src}
            alt={s.alt}
            fill
            priority={i === 0}
            sizes="100vw"
            style={{ objectPosition: s.pos }}
            className="object-cover"
          />
        </div>
      ))}

      <div className="absolute inset-0 -z-10 bg-black/45 md:bg-gradient-to-r md:from-black/80 md:via-black/50 md:to-black/10" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-black/60 to-transparent" aria-hidden />

      <button onClick={() => go(current - 1)} aria-label="Previous slide" className={`${arrow} left-5`}>
        <ChevronLeft className="size-6" aria-hidden />
      </button>
      <button onClick={() => go(current + 1)} aria-label="Next slide" className={`${arrow} right-5`}>
        <ChevronRight className="size-6" aria-hidden />
      </button>

      <div className={`${wrap} relative z-10 py-16 md:py-20`}>
        <div key={current} lang={slide.lang} className={`hero-text max-w-[640px] ${kn ? "font-kn" : ""}`}>
          <span className="block h-0.5 w-12 bg-brass-soft" aria-hidden />
          <p className={`mt-4 text-sm font-semibold text-white/90 ${kn ? "" : "uppercase tracking-[0.16em]"}`}>
            {slide.eyebrow}
          </p>
          <h1 className={`mt-5 text-[clamp(2.3rem,5vw,4.2rem)] text-white ${kn ? "font-semibold leading-[1.3]" : "leading-[1.06]"}`}>
            {slide.title}
          </h1>
          <p className={`mt-5 max-w-[56ch] text-lg text-white/90 ${kn ? "leading-relaxed" : ""}`}>{slide.lead}</p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/appointment"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-white px-6 py-3 font-semibold text-ink transition-colors hover:bg-brassl"
            >
              <CalendarDays className="size-5" aria-hidden /> {slide.book}
            </Link>
            <a
              href={`tel:${firm.phone.replace(/\s/g, "")}`}
              lang="en"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-white/70 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/15"
            >
              <Phone className="size-5" aria-hidden /> {firm.phone}
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/25 pt-6 text-[0.95rem] text-white/90">
            {slide.points.map((p) => (
              <li key={p.t} className="flex items-center gap-2.5">
                <p.icon className="size-4 shrink-0 text-brass-soft" aria-hidden /> {p.t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-5 z-20">
        <div className={`${wrap} flex items-center justify-between gap-4`}>
          <p lang={slide.lang} className={`hidden rounded bg-black/45 px-3 py-1.5 text-sm text-white/90 backdrop-blur sm:block ${kn ? "font-kn" : ""}`}>
            {slide.label}
          </p>
          <div className="ml-auto flex items-center gap-3">
            <div className="flex gap-2">
              {slides.map((s, i) => (
                <button
                  key={s.label}
                  onClick={() => go(i)}
                  aria-label={`Go to slide ${i + 1} of ${slides.length}`}
                  aria-current={i === current}
                  className={`h-2.5 rounded-full transition-all duration-300 ${i === current ? "w-8 bg-white" : "w-2.5 bg-white/55 hover:bg-white/85"}`}
                />
              ))}
            </div>
            {!reduced && (
              <button
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                className="grid size-9 place-items-center rounded-full bg-white/20 text-white ring-1 ring-white/50 backdrop-blur transition hover:bg-white hover:text-ink"
              >
                {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
