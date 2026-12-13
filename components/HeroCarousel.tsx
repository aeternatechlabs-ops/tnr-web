"use client";
import Image, { StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Landmark } from "lucide-react";
import karnatakaHC from "@/public/images/karnataka-high-court.jpg";
import vidhanaSoudha from "@/public/images/vidhana-soudha.jpg";
import lawLibrary from "@/public/images/law-library.jpg";
import vidhanaNight from "@/public/images/vidhana-soudha-night.jpg";

type Slide = {
  src: StaticImageData;
  alt: string;
  caption: string;
  sub: string;
  kannada?: boolean;
};

const slides: Slide[] = [
  {
    src: karnatakaHC,
    alt: "Karnataka High Court building in Bangalore, the Indo-Saracenic red-brick facade",
    caption: "Karnataka High Court",
    sub: "Bangalore · Where we appear",
  },
  {
    src: vidhanaSoudha,
    alt: "Vidhana Soudha, Bangalore — the granite neo-Dravidian Karnataka state legislature building, panoramic daytime view",
    caption: "Vidhana Soudha",
    sub: "The seat of Karnataka law",
  },
  {
    src: lawLibrary,
    alt: "Law library with rows of legal books — the working environment of an advocate",
    caption: "TNR Law Associates",
    sub: "Practising law in Bangalore",
  },
  {
    src: vidhanaNight,
    alt: "Vidhana Soudha illuminated at night during Karnataka Rajyotsava celebrations",
    caption: "ಕರ್ನಾಟಕ",
    sub: "Serving Karnataka",
    kannada: true,
  },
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

  const s = slides[current];

  return (
    <figure
      className="hero-art relative order-1 lg:order-2"
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocus={pause}
      onBlur={resume}
    >
      <div className="absolute -inset-3 -z-10 rounded-[28px] bg-brassl md:-inset-5" aria-hidden />

      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-[0_20px_50px_-20px_rgba(27,42,65,0.35)] lg:aspect-[4/5]">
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
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover object-[50%_25%]"
            />
          </div>
        ))}

        {/* Prev / Next */}
        <button
          onClick={() => go(current - 1)}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 z-10 -translate-y-1/2 grid size-9 place-items-center rounded-full bg-white/80 text-ink shadow backdrop-blur hover:bg-white"
        >
          <ChevronLeft className="size-5" aria-hidden />
        </button>
        <button
          onClick={() => go(current + 1)}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 z-10 -translate-y-1/2 grid size-9 place-items-center rounded-full bg-white/80 text-ink shadow backdrop-blur hover:bg-white"
        >
          <ChevronRight className="size-5" aria-hidden />
        </button>

        {/* Dot indicators */}
        <div className="absolute bottom-14 left-1/2 z-10 flex -translate-x-1/2 gap-2" role="tablist" aria-label="Slides">
          {slides.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === current}
              aria-label={`Slide ${i + 1}`}
              onClick={() => go(i)}
              className={`h-1.5 rounded-full transition-all ${i === current ? "w-6 bg-white" : "w-1.5 bg-white/50"}`}
            />
          ))}
        </div>
      </div>

      {/* Caption */}
      <figcaption className="absolute bottom-3 left-3 flex items-center gap-2.5 rounded-lg bg-white/95 px-3 py-2 shadow-lg backdrop-blur md:bottom-4 md:left-4 md:gap-3 md:rounded-xl md:px-4 md:py-3">
        <span className="hidden size-10 place-items-center rounded-full bg-brassl text-brass md:grid">
          <Landmark className="size-5" aria-hidden />
        </span>
        <span className="leading-tight">
          <span className={`block font-semibold ${s.kannada ? "font-sans" : ""}`}>{s.caption}</span>
          <span className="text-xs text-ink2 md:text-sm">{s.sub}</span>
        </span>
      </figcaption>
    </figure>
  );
}
