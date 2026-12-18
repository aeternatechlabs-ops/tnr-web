"use client";
import { getImageProps } from "next/image";
import type { StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Phone, Play } from "lucide-react";
import litigationArt from "@/public/images/hero/slides/01-litigation-real-estate-art.jpg";
import litigationPhoto from "@/public/images/hero/slides/01-litigation-real-estate-photo.jpg";
import draftingArt from "@/public/images/hero/slides/02-legal-advice-drafting-art.jpg";
import draftingPhoto from "@/public/images/hero/slides/02-legal-advice-drafting-photo.jpg";
import criminalArt from "@/public/images/hero/slides/03-criminal-defence-art.jpg";
import criminalPhoto from "@/public/images/hero/slides/03-criminal-defence-photo.jpg";
import familyArt from "@/public/images/hero/slides/04-family-matrimonial-art.jpg";
import familyPhoto from "@/public/images/hero/slides/04-family-matrimonial-photo.jpg";
import cyberArt from "@/public/images/hero/slides/05-cyber-law-art.jpg";
import cyberPhoto from "@/public/images/hero/slides/05-cyber-law-photo.jpg";
import knArt from "@/public/images/hero/slides/06-complete-legal-services-kn-art.jpg";
import knPhoto from "@/public/images/hero/slides/06-complete-legal-services-kn-photo.jpg";
import { firm } from "@/lib/site";

type Slide = {
  art: StaticImageData;
  photo: StaticImageData;
  lang: "en" | "kn";
  eyebrow: string;
  title: string;
  /** Text between asterisks is emphasised. */
  points: string[];
  cta: string;
  book: string;
  contact: string;
  /** Left edge of the cream panel in the 2400x960 artwork. */
  edge: number;
  /** Left edge of the text column in the artwork. */
  x: number;
  /** Start and end of the round phone icon in the maroon bar. */
  icon: [number, number];
};

const en = { eyebrow: "TNR Law Associates · Bengaluru", book: "Book an appointment", contact: "Contact Us:" };

const slides: Slide[] = [
  {
    art: litigationArt,
    photo: litigationPhoto,
    lang: "en",
    ...en,
    title: "Litigation, Non-Litigation & Real Estate",
    points: [
      "Litigation — Civil, Criminal, Commercial & High Court Matters",
      "Non-Litigation — Notices, Agreements, Advisory & Compliance",
      "Real Estate — Title Verification, Registration & Property Disputes *in Karnataka*",
    ],
    cta: "Comprehensive Legal Support for Litigation, Non-Litigation & Real Estate",
    edge: 1464,
    x: 1539,
    icon: [1561, 1631],
  },
  {
    art: draftingArt,
    photo: draftingPhoto,
    lang: "en",
    ...en,
    title: "Legal Advice & Drafting",
    points: [
      "Legal Opinions & Case-Specific Advice",
      "Petitions, Plaints & Written Statements",
      "Contracts, Agreements, Deeds & Notices",
      "Affidavits, Wills & Power of Attorney",
    ],
    cta: "Expert Legal Advice & Documentation Services",
    edge: 1519,
    x: 1577,
    icon: [1532, 1608],
  },
  {
    art: criminalArt,
    photo: criminalPhoto,
    lang: "en",
    ...en,
    title: "Criminal Defence",
    points: [
      "Criminal Trials & Appeals",
      "Bail & Anticipatory Bail Matters",
      "White-Collar & Financial Crime Matters",
      "Cyber & Technology-Related Offences",
    ],
    cta: "Criminal Law & Court Representation Services",
    edge: 1474,
    x: 1535,
    icon: [1530, 1606],
  },
  {
    art: familyArt,
    photo: familyPhoto,
    lang: "en",
    ...en,
    title: "Family & Matrimonial Law",
    points: [
      "Divorce & Mutual Consent Matters",
      "Child Custody & Visitation Rights",
      "Maintenance & Alimony Matters",
      "Domestic Violence & Family Court Matters",
    ],
    cta: "Family & Matrimonial Legal Services",
    edge: 1470,
    x: 1535,
    icon: [1530, 1606],
  },
  {
    art: cyberArt,
    photo: cyberPhoto,
    lang: "en",
    ...en,
    title: "Cyber Law & Digital Crime",
    points: [
      "Online Fraud, Hacking & Data Theft Matters",
      "IT Act, Data Privacy & Social Media Issues",
      "Cybercrime Complaints & Legal Remedies (including in *Karnataka Courts*)",
    ],
    cta: "Cyber Law & Digital Legal Services",
    edge: 1467,
    x: 1535,
    icon: [1532, 1611],
  },
  {
    art: knArt,
    photo: knPhoto,
    lang: "kn",
    eyebrow: "ಟಿಎನ್‌ಆರ್ ಲಾ ಅಸೋಸಿಯೇಟ್ಸ್ · ಬೆಂಗಳೂರು",
    book: "ಭೇಟಿಗೆ ಸಮಯ ಕಾಯ್ದಿರಿಸಿ",
    contact: "ಸಂಪರ್ಕಿಸಿ:",
    title: "ಸಂಪೂರ್ಣ ಕಾನೂನು ಸೇವೆಗಳು ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ",
    points: [
      "ಸಿವಿಲ್, ಕ್ರಿಮಿನಲ್ ಮತ್ತು ವ್ಯವಹಾರಿಕ ನ್ಯಾಯಾಂಗ ವ್ಯಾಜ್ಯಗಳು",
      "ಕಾನೂನು ಸಲಹೆ ಮತ್ತು ದಾಖಲೆಗಳ ಕರಡು ರಚನೆ",
      "ಆಸ್ತಿ, ಭೂಮಿ ಮತ್ತು ನೋಂದಣಿ ಸಂಬಂಧಿತ ಪ್ರಕರಣಗಳು",
      "ಕುಟುಂಬ ಮತ್ತು ವಿವಾಹ ಸಂಬಂಧಿತ ಪ್ರಕರಣಗಳು",
      "ಸೈಬರ್ ಅಪರಾಧ ಹಾಗೂ ಡಿಜಿಟಲ್ ಕಾನೂನು ಸೇವೆಗಳು",
    ],
    cta: "ಕರ್ನಾಟಕಕ್ಕಾಗಿ ಸಮಗ್ರ ಕಾನೂನು ಸೇವೆಗಳು",
    edge: 1430,
    x: 1496,
    icon: [1496, 1566],
  },
];

const ART_W = 2400;
const ART_H = 960;
const TEXT_RIGHT = 2338;
const words = (s: Slide) =>
  [s.title, ...s.points, s.cta]
    .join(" ")
    .split(/\s+/)
    .filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
/** 2s to take in the photo, then ~130ms per word (about 450 wpm, skim speed), clamped to 5-7s. Kannada reads slower. */
const dwells = slides.map((s) => {
  const ms = 2000 + words(s) * (s.lang === "kn" ? 165 : 130);
  return Math.round(Math.min(7000, Math.max(5000, ms)) / 100) * 100;
});
const query = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (cb: () => void) => {
  const m = window.matchMedia(query);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

const pct = (n: number, of: number) => `${(n / of) * 100}%`;
/** Font size that tracks banner width (cqw), with a readable floor. */
const fs = (cq: number, minRem: number) => `max(${minRem}rem, ${cq}cqw)`;

const navBtn =
  "absolute top-1/2 z-20 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-white ring-1 ring-white/40 backdrop-blur transition hover:bg-white hover:text-ink lg:grid";

function Rich({ text }: { text: string }) {
  return text.split("*").map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold text-[#7a1c30]">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export default function HeroCarousel() {
  const [{ current, prev }, setState] = useState({ current: 0, prev: -1 });
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(true);
  const rootRef = useRef<HTMLElement>(null);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let intersecting = true;
    const sync = () => setInView(intersecting && !document.hidden);
    const io = new IntersectionObserver(([e]) => {
      intersecting = e.isIntersecting;
      sync();
    }, { threshold: 0.4 });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  const reduced = useSyncExternalStore(subscribeMotion, () => window.matchMedia(query).matches, () => false);

  const pictures = useMemo(
    () =>
      slides.map((s, i) => {
        const a = getImageProps({ src: s.art, alt: "", sizes: "100vw", quality: 90 });
        const p = getImageProps({ src: s.photo, alt: "", sizes: "100vw", quality: 75, priority: i === 0, loading: "eager" });
        return { artSet: a.props.srcSet, img: p.props };
      }),
    [],
  );

  const total = slides.length;
  const goTo = (i: number) =>
    setState((s) => {
      const next = (i + total) % total;
      return next === s.current ? s : { current: next, prev: s.current };
    });
  const step = (dir: 1 | -1) => setState((s) => ({ current: (s.current + dir + total) % total, prev: s.current }));

  const halted = paused || hovered || focused;
  const upcoming = (current + 1) % total;

  return (
    <section
      ref={rootRef}
      aria-roledescription="carousel"
      aria-label="Our legal services"
      className="bg-[#2a0e17]"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setFocused(true)}
      onBlur={() => setFocused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      <h1 className="sr-only">TNR Law Associates, advocates and legal consultants in Bengaluru</h1>
      <div
        className="@container relative mx-auto aspect-[3/2] w-full max-w-[2000px] overflow-hidden lg:aspect-[5/2]"
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        }}
      >
        <div aria-live={halted ? "polite" : "off"} className="absolute inset-0">
          {slides.map((s, i) => {
            const active = i === current;
            const kn = s.lang === "kn";
            const mounted = active || i === prev || i === upcoming;
            return (
              <div
                key={s.title}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${total}`}
                inert={!active}
                className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                  active ? "z-10 opacity-100" : i === prev ? "z-[5] opacity-100" : "z-0 opacity-0"
                }`}
              >
                {mounted && (
                  <picture>
                    <source media="(min-width: 1024px)" srcSet={pictures[i].artSet} sizes="100vw" />
                    <img {...pictures[i].img} alt="" className="size-full object-cover" />
                  </picture>
                )}

                <div
                  lang={s.lang}
                  className={`absolute hidden flex-col lg:flex ${kn ? "font-kn" : ""}`}
                  style={{
                    left: pct(s.x, ART_W),
                    right: pct(ART_W - TEXT_RIGHT, ART_W),
                    top: pct(50, ART_H),
                    bottom: pct(ART_H - 742, ART_H),
                  }}
                >
                  <p
                    className={`flex items-center font-semibold text-brass ${kn ? "" : "uppercase tracking-[0.2em]"}`}
                    style={{ fontSize: fs(1.08, 0.7), gap: "1.2cqw" }}
                  >
                    <span className="h-px flex-1 bg-brass-soft" aria-hidden />
                    <span>{s.eyebrow}</span>
                    <span className="h-px flex-1 bg-brass-soft" aria-hidden />
                  </p>
                  <h2
                    className="font-semibold text-ink-deep"
                    style={{
                      fontSize: kn ? fs(2.35, 1.2) : fs(2.85, 1.35),
                      lineHeight: kn ? 1.28 : 1.08,
                      marginTop: "1.2cqw",
                    }}
                  >
                    {s.title}
                  </h2>
                  <span
                    className="block bg-gradient-to-r from-brass-soft to-transparent"
                    style={{ height: "0.1cqw", minHeight: 1.5, width: "7cqw", marginTop: "1.2cqw" }}
                    aria-hidden
                  />
                  <ul
                    className="text-ink-deep"
                    style={{
                      fontSize: fs(1.15, 0.78),
                      lineHeight: kn ? 1.45 : 1.35,
                      marginTop: "1.3cqw",
                      marginBottom: "1.4cqw",
                      display: "grid",
                      rowGap: kn ? "0.6cqw" : "0.85cqw",
                    }}
                  >
                    {s.points.map((p) => (
                      <li key={p} className="flex" style={{ gap: "1cqw" }}>
                        <span
                          className="shrink-0 rotate-45 bg-brass-soft"
                          style={{ width: "0.6cqw", height: "0.6cqw", marginTop: "0.55em" }}
                          aria-hidden
                        />
                        <span>
                          <Rich text={p} />
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/appointment"
                    className="mt-auto flex items-center justify-center bg-[#661626] text-center font-semibold text-white shadow-[0_0.4cqw_1.2cqw_rgb(60_8_20/0.28)] transition-colors hover:bg-[#7d1d33]"
                    style={{
                      fontSize: fs(1.42, 0.82),
                      lineHeight: kn ? 1.4 : 1.3,
                      borderRadius: "0.8cqw",
                      padding: "1.15cqw 1.8cqw",
                      gap: "1cqw",
                    }}
                  >
                    <span>
                      {s.cta}
                      <span className="sr-only">. {s.book}</span>
                    </span>
                    <ArrowRight className="shrink-0" style={{ width: "1.8cqw", height: "1.8cqw" }} aria-hidden />
                  </Link>
                </div>

                <a
                  href={`tel:${firm.phone.replace(/\s/g, "")}`}
                  lang={s.lang}
                  className={`absolute hidden items-center whitespace-nowrap font-bold outline-offset-[-2px] focus-visible:outline-[#f2c35a] lg:flex ${kn ? "font-kn" : ""}`}
                  style={{
                    left: pct(s.icon[0] - 12, ART_W),
                    right: 0,
                    top: pct(836, ART_H),
                    height: pct(90, ART_H),
                    paddingLeft: `${(s.icon[1] + 26 - (s.icon[0] - 12)) / 24}cqw`,
                    fontSize: fs(1.9, 0.9),
                  }}
                >
                  <span className="text-white">{s.contact}</span>
                  <span lang="en" className="text-[#f2c35a]" style={{ marginLeft: "0.6cqw" }}>
                    {firm.phone}
                  </span>
                </a>
              </div>
            );
          })}
        </div>

        <button onClick={() => step(-1)} aria-label="Previous slide" className={`${navBtn} left-3`}>
          <ChevronLeft className="size-6" aria-hidden />
        </button>
        <button
          onClick={() => step(1)}
          aria-label="Next slide"
          className={navBtn}
          style={{ left: `calc(${pct(slides[current].edge, ART_W)} - 3.75rem)` }}
        >
          <ChevronRight className="size-6" aria-hidden />
        </button>

        <div className="absolute bottom-2 left-2 z-20 flex items-center gap-0.5 rounded-full bg-black/55 p-1 backdrop-blur lg:bottom-4 lg:left-5">
          {slides.map((s, i) => (
            <button
              key={s.title}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1} of ${total}`}
              aria-current={i === current}
              className="grid h-7 place-items-center px-1"
            >
              {i === current ? (
                <span className="block h-2 w-9 overflow-hidden rounded-full bg-white/40">
                  {reduced ? (
                    <span className="block h-full w-full bg-white" />
                  ) : (
                    <span
                      key={current}
                      className="hero-progress block h-full w-full origin-left bg-white"
                      style={{ animationDuration: `${dwells[current]}ms`, animationPlayState: halted || !inView ? "paused" : "running" }}
                      onAnimationEnd={() => step(1)}
                    />
                  )}
                </span>
              ) : (
                <span className="block size-2 rounded-full bg-white/70 transition-colors hover:bg-white" />
              )}
            </button>
          ))}
          {!reduced && (
            <button
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              className="ml-1 grid size-8 place-items-center rounded-full text-white transition hover:bg-white/25"
            >
              {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
            </button>
          )}
        </div>
      </div>

      <div className="grid bg-gradient-to-b from-[#fdf3e3] to-[#f8ecd8] lg:hidden">
        {slides.map((s, i) => {
          const active = i === current;
          const kn = s.lang === "kn";
          return (
            <div
              key={s.title}
              lang={s.lang}
              inert={!active}
              className={`flex flex-col transition-opacity duration-300 [grid-area:1/1] ${kn ? "font-kn" : ""} ${
                active ? "opacity-100" : "invisible opacity-0"
              }`}
            >
              <div className="mx-auto w-full max-w-2xl px-5 pb-7 pt-6 sm:px-8">
                <p
                  className={`flex items-center gap-3 text-[0.72rem] font-semibold text-brass ${kn ? "" : "uppercase tracking-[0.18em]"}`}
                >
                  <span className="h-px flex-1 bg-brass-soft" aria-hidden />
                  <span>{s.eyebrow}</span>
                  <span className="h-px flex-1 bg-brass-soft" aria-hidden />
                </p>
                <h2
                  className={`mt-3 text-[clamp(1.85rem,6.5vw,2.5rem)] font-semibold text-ink-deep ${kn ? "leading-[1.3]" : "leading-[1.08]"}`}
                >
                  {s.title}
                </h2>
                <span className="mt-4 block h-0.5 w-14 bg-gradient-to-r from-brass-soft to-transparent" aria-hidden />
                <ul className="mt-4 space-y-2.5 text-[0.98rem] leading-snug text-ink-deep">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-[0.5em] size-1.5 shrink-0 rotate-45 bg-brass-soft" aria-hidden />
                      <span>
                        <Rich text={p} />
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/appointment"
                  className="mt-6 flex min-h-12 items-center justify-between gap-3 rounded-lg bg-[#661626] px-4 py-3 font-semibold leading-snug text-white shadow-md transition-colors hover:bg-[#7d1d33]"
                >
                  <span>
                    {s.cta}
                    <span className="sr-only">. {s.book}</span>
                  </span>
                  <ArrowRight className="size-5 shrink-0" aria-hidden />
                </Link>
              </div>
              <a
                href={`tel:${firm.phone.replace(/\s/g, "")}`}
                className="mt-auto flex min-h-14 items-center justify-center gap-2.5 bg-[#5a1222] px-5 font-bold text-white focus-visible:outline-[#f2c35a]"
              >
                <Phone className="size-4 text-[#f2c35a]" aria-hidden /> {s.contact}{" "}
                <span lang="en" className="text-[#f2c35a]">
                  {firm.phone}
                </span>
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
