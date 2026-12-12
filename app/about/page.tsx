import type { Metadata } from "next";
import { BadgeCheck, UserRound } from "lucide-react";
import ChambersIllustration from "@/components/ChambersIllustration";
import CtaBand from "@/components/CtaBand";
import PageIntro from "@/components/PageIntro";
import { commitments, journey } from "@/lib/content";
import { wrap } from "@/lib/ui";

export const metadata: Metadata = { title: "About", description: "How a matter runs at TNR Law Associates and what the firm commits to." };

export default function About() {
  return (
    <>
      <PageIntro title="About TNR Law Associates" lead="A law firm for property disputes and legal documents, appearing from the lower courts to the High Court." />
      <section className="py-14 md:py-16">
        <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
          <ChambersIllustration />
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
          <p className="mt-3 max-w-[60ch] text-ink2">Profiles appear here once the firm has confirmed what it may publish under the Bar Council of India rules.</p>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {["Managing partner", "Partner", "Advocate"].map((r) => (
              <li key={r} className="rounded-2xl border border-dashed border-[#8a97aa] bg-white p-6">
                <span className="grid size-16 place-items-center rounded-full bg-mist text-ink2"><UserRound className="size-8" aria-hidden /></span>
                <h3 className="mt-4 text-xl">{r}</h3>
                <p className="text-ink2">Name, enrolment number and qualifications to be added.</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
