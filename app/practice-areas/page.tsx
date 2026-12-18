import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import PageIntro from "@/components/PageIntro";
import { areas } from "@/lib/content";
import { wrap } from "@/lib/ui";

export const metadata: Metadata = { title: "Practice areas", description: "Property litigation, non-litigation matters, legal opinion, legal drafting and corporate drafting." };

export default function PracticeAreas() {
  return (
    <>
      <PageIntro title="Practice areas" lead="Five areas of work, from a contested property suit to a company agreement. Each is handled by an advocate who stays on your matter." />
      <section className="py-14 md:py-16">
        <div className={`${wrap} grid gap-6 md:grid-cols-2`}>
          {areas.map((a, i) => (
            <article key={a.slug} className={`rounded-2xl border border-line bg-white p-7 md:p-8 ${i === 0 ? "md:col-span-2" : ""}`}>
              <div className="flex items-start gap-4">
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-brassl text-brass"><a.icon className="size-7" aria-hidden /></span>
                <div>
                  <h2 className="text-3xl">{a.title}</h2>
                  <p className="mt-2 max-w-[62ch] text-ink2">{a.intro}</p>
                </div>
              </div>
              <ul className={`mt-6 grid gap-2.5 ${i === 0 ? "md:grid-cols-2" : ""}`}>
                {a.handles.map((h) => <li key={h} className="flex items-start gap-2.5"><Check className="mt-1 size-5 shrink-0 text-brass" aria-hidden /> {h}</li>)}
              </ul>
              <Link href={`/practice-areas/${a.slug}`} className="mt-6 inline-flex items-center gap-2 font-semibold text-brass underline underline-offset-4 hover:text-ink">
                How we handle {a.title.toLowerCase()} <ArrowRight className="size-5" aria-hidden />
              </Link>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
