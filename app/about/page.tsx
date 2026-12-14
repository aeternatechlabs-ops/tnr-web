import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import PageIntro from "@/components/PageIntro";
import { commitments, journey } from "@/lib/content";
import { wrap } from "@/lib/ui";
import { team } from "@/lib/people";
import vidhanaSoudha from "@/public/images/sections/vidhana-portico.jpg";

export const metadata: Metadata = { title: "About", description: "How a matter runs at TNR Law Associates and what the firm commits to. Based in Bangalore, Karnataka." };

export default function About() {
  return (
    <>
      <PageIntro title="About TNR Law Associates" lead="A law firm for property disputes and legal documents, appearing from the lower courts to the High Court." />
      <section className="py-14 md:py-16">
        <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
          <figure className="overflow-hidden rounded-2xl">
            <Image
              src={vidhanaSoudha}
              alt="Vidhana Soudha, Bangalore: the central dome and columned portico of the Karnataka state legislature building"
              placeholder="blur"
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-[4/3] w-full object-cover object-[50%_30%]"
            />
            <figcaption className="mt-2 text-sm text-ink2">Vidhana Soudha, Bangalore, the seat of the Karnataka legislature.</figcaption>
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
      <section id="advocates" className="py-14 md:py-16">
        <div className={wrap}>
          <h2>Our advocates</h2>
          <p className="mt-3 max-w-[60ch] text-ink2">Demo photos shown for review. Names, enrolment numbers and qualifications will be confirmed before launch.</p>
          <ul className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {team.map((m) => (
              <li key={m.role} className="overflow-hidden rounded-2xl border border-line bg-white">
                <Image src={m.photo} alt={`${m.role}, demo photo`} sizes="(min-width: 1024px) 270px, 50vw" placeholder="blur" className="aspect-[6/7] w-full object-cover object-top" />
                <div className="p-4 md:p-5">
                  <h3 className="text-lg md:text-xl">{m.role}</h3>
                  <p className="mt-1 text-sm text-ink2">{m.focus}</p>
                  <p className="mt-2 text-xs text-ink2/80">Name and enrolment number to be confirmed.</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
