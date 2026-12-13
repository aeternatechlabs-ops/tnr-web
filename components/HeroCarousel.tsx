"use client";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Bell, CalendarDays, ChevronLeft, ChevronRight, Check, Layers, Phone, Scale } from "lucide-react";
import karnatakaHC from "@/public/images/karnataka-high-court.jpg";
import vidhanaSoudha from "@/public/images/vidhana-soudha.jpg";
import lawLibrary from "@/public/images/law-library.jpg";
import vidhanaNight from "@/public/images/vidhana-soudha-night.jpg";
import { firm } from "@/lib/site";
import { btn } from "@/lib/ui";

type Slide = {
  src: StaticImageData;
  alt: string;
  label: string;
};

const slides: Slide[] = [
  {
    src: karnatakaHC,
    alt: "Karnataka High Court building in Bangalore — the Indo-Saracenic facade",
    label: "Karnataka High Court",
  },
  {
    src: vidhanaSoudha,
    alt: "Vidhana Soudha, Bangalore — the granite neo-Dravidian Karnataka state legislature, panoramic view",
    label: "Vidhana Soudha",
  },
  {
    src: lawLibrary,
    alt: "Law library with rows of legal books — the working environment of an advocate",
    label: "TNR Law Associates",
  },
  {
    src: vidhanaNight,
    alt: "Vidhana Soudha illuminated at night during Karnataka Rajyotsava celebrations",
    label: "ಕರ್ನಾಟಕ · Serving Karnataka",
  },
];

const bullets = [
  { icon: Scale,   t: "Property Litigation & Title Disputes" },
  { icon: Layers,  t: "Legal Opinions & Document Drafting" },
  { icon: Check,   t: "Corporate Contracts & Agreements" },
  { icon: Bell,    t: "Hearing Reminders — Never Miss a Date" },
];

const INTERVAL = 5000;

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced.current) return;
    timer.current = setInterval(() => setCurrent((c) => (c + 1) % slides.length), INTERVAL);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, []);

  const go = (idx: number) => {
    setCurrent((idx + slides.length) % slides.length);
    if (timer.current) { clearInterval(timer.current); timer.current = null; }
  };

  const pause = () => { if (timer.current) { clearInterval(timer.current); timer.current = null; } };
  const resume = () => {
    if (reduced.current || timer.current) return;
    timer.current = setInterval(() => setCurrent((c) => (c + 1) % slides.length), INTERVAL);
  };

  return (
    <section
      aria-label="Hero"
      className="relative grid min-h-[88vh] grid-rows-[1fr] overflow-hidden md:grid-cols-[65fr_35fr] md:grid-rows-none"
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocus={pause}
      onBlur={resume}
    >
      {/* ── LEFT: full-bleed image panel ── */}
      <div className="relative min-h-[55vw] md:min-h-0">
        {slides.map((slide, i) => (
          <div
            key={i}
            aria-hidden={i !== current}
            className={`absolute inset-0 transition-opacity duration-700 ${i === current ? "opacity-100" : "opacity-0"}`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={i === 0}
              sizes="(min-width: 768px) 65vw, 100vw"
              className="object-cover object-center"
            />
          </div>
        ))}

        {/* Gradient overlay at bottom for dot legibility */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent" aria-hidden />

        {/* Prev arrow */}
        <button
          onClick={() => go(current - 1)}
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 z-10 -translate-y-1/2 grid size-10 place-items-center rounded-full bg-white/80 text-ink shadow-lg backdrop-blur transition hover:bg-white"
        >
          <ChevronLeft className="size-5" aria-hidden />
        </button>

        {/* Next arrow */}
        <button
          onClick={() => go(current + 1)}
          aria-label="Next slide"
          className="absolute right-4 top-1/2 z-10 -translate-y-1/2 grid size-10 place-items-center rounded-full bg-white/80 text-ink shadow-lg backdrop-blur transition hover:bg-white"
        >
          <ChevronRight className="size-5" aria-hidden />
        </button>

        {/* Dot indicators */}
        <div
          className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-2"
          role="tablist"
          aria-label="Slide indicators"
        >
          {slides.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === current}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => go(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current ? "w-7 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>

        {/* Slide label badge */}
        <div className="absolute bottom-14 left-5 z-10 rounded-md bg-black/50 px-3 py-1.5 text-sm font-medium text-white backdrop-blur">
          {slides[current].label}
        </div>
      </div>

      {/* ── RIGHT: text panel ── */}
      <div className="flex flex-col justify-center gap-6 bg-paper px-7 py-10 md:px-10 md:py-14 lg:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">
          Bangalore · Karnataka High Court
        </p>

        <h1 className="leading-[1.1]">
          Property &amp; Legal Experts in Bangalore
        </h1>

        <ul className="grid gap-3">
          {bullets.map((b) => (
            <li key={b.t} className="flex items-start gap-3">
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brassl text-brass">
                <b.icon className="size-3.5" aria-hidden />
              </span>
              <span className="text-[0.97rem] text-ink2">{b.t}</span>
            </li>
          ))}
        </ul>

        <div className="mt-1 rounded-xl border border-[#e3d3b4] bg-brassl p-5">
          <p className="font-semibold text-ink">
            Speak with an advocate about your matter.
          </p>
          <p className="mt-1 text-sm text-ink2">
            Send a request — our team calls you to confirm a time.
          </p>
          <Link href="/appointment" className={`${btn} mt-4 w-full justify-center`}>
            <CalendarDays className="size-5" aria-hidden /> Book an appointment
          </Link>
          <a
            href={`tel:${firm.phone.replace(/\s/g, "")}`}
            className="mt-3 flex items-center justify-center gap-2 text-sm font-semibold text-ink2 hover:text-ink"
          >
            <Phone className="size-4" aria-hidden /> {firm.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
