import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import PageIntro from "@/components/PageIntro";
import { faq } from "@/lib/content";
import { wrap } from "@/lib/ui";

export const metadata: Metadata = { title: "FAQ", description: "Answers to common questions about meeting TNR Law Associates." };

export default function Faq() {
  return (
    <>
      <PageIntro title="Frequently asked questions" lead="Short answers to what clients ask before the first meeting. This is general information, not legal advice." />
      <section className="py-12 md:py-16">
        <div className={`${wrap} max-w-3xl`}>
          <div className="border-t border-line">
            {faq.map((f) => (
              <details key={f.q} className="border-b border-line py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-lg font-semibold">{f.q}<ChevronDown className="chev size-5 shrink-0 text-brass transition-transform" aria-hidden /></summary>
                <p className="mt-3 text-ink2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Still have a question? Ask an advocate." />
    </>
  );
}
