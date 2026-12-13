import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import PageIntro from "@/components/PageIntro";
import { commitments, journey } from "@/lib/content";
import { wrap } from "@/lib/ui";
import vidhanaSoudha from "@/public/images/vidhana-soudha.jpg";

export const metadata: Metadata = { title: "About", description: "How a matter runs at TNR Law Associates and what the firm commits to. Based in Bangalore, Karnataka." };

const team = [
  { role: "Managing Partner", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80", alt: "Managing Partner placeholder photo" },
  { role: "Partner", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80", alt: "Partner placeholder photo" },
  { role: "Senior Advocate", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80", alt: "Senior Advocate placeholder photo" },
];

export default function About() {
  return (
    <>
      <PageIntro title="About TNR Law Associates" lead="A law firm for property disputes and legal documents, appearing from the lower courts to the High Court." />
      <section className="py-14 md:py-16">
        <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
          <figure className="overflow-hidden rounded-2xl">
            <Image
              src={vidhanaSoudha}
              alt="Vidhana Soudha, Bangalore — the granite neo-Dravidian Karnataka state legislature building"
              placeholder="blur"
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-[16/9] w-full object-cover object-center"
            />
            <figcaption className="mt-2 text-sm text-ink2">Vidhana Soudha, Bangalore — the seat of Karnataka law.</figcaption>
          </figure>
          <div>
            <h2>Our commitments</h2>
            <ul className="mt-6 border-t border-line">
              {commitments.map((c) => (
                <li key={c.t} className="grid grid-cols-[28px_1fr] gap-4 border-b border-line py-4">
                  <BadgeCheck className="mt-1 size-6 text-brass" aria-hidden />
                  <div><h3 className="text-lg">{c.t}</h3><p className="text-ink2">{c.d}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="border-y border-line bg-white py-14 md:py-16">
        <div className={wrap}>
          <h2>How a matter runs</h2>
          <ol className="mt-8 grid gap-0 border-t-2 border-ink md:grid-cols-5">
            {journey.map((s, i) => (
              <li key={s.t} className="border-b border-line py-5 md:border-b-0 md:border-r md:px-5 md:first:pl-0 md:last:border-r-0">
                <span className="font-serif text-3xl text-brass" aria-hidden>{i + 1}</span>
                <h3 className="mt-1 text-lg">{s.t}</h3>
                <p className="mt-1 text-[0.97rem] text-ink2">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="py-14 md:py-16">
        <div className={wrap}>
          <h2>Our advocates</h2>
          <p className="mt-3 max-w-[60ch] text-ink2">Demo photos shown for review. Names, enrolment numbers and qualifications will be confirmed before launch.</p>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m) => (
              <li key={m.role} className="rounded-2xl border border-line bg-white p-6">
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src={m.img}
                    alt={m.alt}
                    width={400}
                    height={400}
                    className="aspect-square w-full object-cover object-top"
                  />
                </div>
                <h3 className="mt-4 text-xl">{m.role}</h3>
                <p className="text-ink2">Name and enrolment number to be confirmed.</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
