import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, FileText, FolderOpen } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import PageIntro from "@/components/PageIntro";
import { areas } from "@/lib/content";
import { btn, wrap } from "@/lib/ui";

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/practice-areas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = areas.find((x) => x.slug === slug);
  return a ? { title: a.title, description: a.short } : {};
}

export default async function Area({ params }: PageProps<"/practice-areas/[slug]">) {
  const { slug } = await params;
  const a = areas.find((x) => x.slug === slug);
  if (!a) notFound();
  const others = areas.filter((x) => x.slug !== a.slug);

  return (
    <>
      <PageIntro title={a.title} lead={a.intro} crumbs={[{ href: "/practice-areas", label: "Practice areas" }]} />
      <section className="py-14 md:py-16">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1.4fr_0.9fr] lg:gap-14`}>
          <div className="grid gap-12">
            <div>
              <h2 className="text-3xl">What we handle</h2>
              <ul className="mt-5 grid gap-3 border-t border-line pt-5 sm:grid-cols-2">
                {a.handles.map((h) => <li key={h} className="flex items-start gap-2.5"><Check className="mt-1 size-5 shrink-0 text-brass" aria-hidden /> {h}</li>)}
              </ul>
            </div>
            <div>
              <h2 className="text-3xl">How it works</h2>
              <ol className="mt-5 grid gap-4">
                {a.steps.map((s, i) => (
                  <li key={s.t} className="grid grid-cols-[44px_1fr] gap-4 rounded-xl border border-line bg-white p-5">
                    <span className="grid size-11 place-items-center rounded-full bg-ink font-semibold text-white">{i + 1}</span>
                    <div><h3 className="text-xl">{s.t}</h3><p className="text-ink2">{s.d}</p></div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <aside className="grid content-start gap-6">
            <div className="rounded-2xl border border-line bg-white p-6">
              <h2 className="flex items-center gap-2.5 text-2xl"><FileText className="size-6 text-brass" aria-hidden /> Documents we prepare</h2>
              <ul className="mt-4 grid gap-2 text-ink2">{a.docs.map((d) => <li key={d}>{d}</li>)}</ul>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6">
              <h2 className="flex items-center gap-2.5 text-2xl"><FolderOpen className="size-6 text-brass" aria-hidden /> Bring to the first meeting</h2>
              <ul className="mt-4 grid gap-2 text-ink2">{a.bring.map((d) => <li key={d}>{d}</li>)}</ul>
            </div>
            <Link href="/appointment" className={btn}>Book an appointment</Link>
          </aside>
        </div>
      </section>
      <section className="border-t border-line bg-white py-12">
        <div className={wrap}>
          <h2 className="text-2xl">Other practice areas</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/practice-areas/${o.slug}`} className="flex items-center justify-between gap-3 rounded-lg border border-line p-4 hover:bg-mist">
                  <span className="flex items-center gap-3"><o.icon className="size-5 text-brass" aria-hidden /> {o.title}</span>
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
