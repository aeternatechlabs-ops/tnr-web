import Link from "next/link";
import { ArrowRight, Bell, Briefcase, Building2, CalendarDays, ChevronDown, House, Landmark, Layers, PenLine, Phone, Quote, Scale, ShieldCheck } from "lucide-react";
import CourtLadder from "@/components/CourtLadder";
import CtaBand from "@/components/CtaBand";
import HeroCarousel from "@/components/HeroCarousel";
import ReminderPhone from "@/components/ReminderPhone";
import { areas, faq, journey, levels, reminders, stats, testimonials } from "@/lib/content";
import { firm } from "@/lib/site";
import CountUp from "@/components/CountUp";
import { btn, btnAlt, wrap } from "@/lib/ui";

const facts = [
  { icon: Landmark, t: "Lower courts to the Karnataka High Court" },
  { icon: Layers, t: "Court work and advisory work" },
  { icon: Bell, t: "Reminders before every hearing" },
];

const expertise = [
  { icon: House, title: "Property Litigation", desc: "Title disputes, possession suits and partition matters argued from civil courts to the Karnataka High Court." },
  { icon: Scale, title: "Legal Opinion", desc: "Written title opinions for buyers, sellers and lenders before a property transaction." },
  { icon: PenLine, title: "Legal Drafting", desc: "Sale deeds, wills, gift deeds and power of attorney — drafted and explained clause by clause." },
  { icon: Building2, title: "Corporate Drafting", desc: "Shareholder agreements, service contracts and employment policies for companies." },
  { icon: Briefcase, title: "Non-Litigation", desc: "Legal notices, negotiation, mediation and settlement without going to court." },
  { icon: Landmark, title: "High Court Practice", desc: "Appeals, revisions and writ petitions before the Karnataka High Court, Bangalore." },
];

export default function Home() {
  return (
    <>
      <section className="bg-gradient-to-b from-white to-paper pb-14 pt-10 md:pb-20 md:pt-14">
        <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14`}>
          <div className="order-2 lg:order-1">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brass">Bangalore · Lower courts to the Karnataka High Court</p>
            <h1 className="mt-3 max-w-[17ch]">Property disputes, opinions and drafting, handled by advocates.</h1>
            <p className="mt-5 max-w-[54ch] text-lg text-ink2">TNR Law Associates acts in property litigation and prepares legal opinions and documents. We appear from the lower courts to the High Court and remind you before every hearing.</p>
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-5">
              {stats.map((s) => (
                <div key={s.t} className="flex flex-col-reverse">
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-ink2">{s.t}</dt>
                  <dd className="font-serif text-4xl leading-none text-brass"><CountUp end={s.end} suffix={s.suffix} /></dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/appointment" className={btn}><CalendarDays className="size-5" aria-hidden /> Book an appointment</Link>
              <a href={`tel:${firm.phone.replace(/\s/g, "")}`} className={btnAlt}><Phone className="size-5" aria-hidden /> Call {firm.phone}</a>
            </div>
            <ul className="mt-8 grid gap-3 border-t border-line pt-6 sm:grid-cols-3">
              {facts.map((f) => (
                <li key={f.t} className="flex items-start gap-3 text-[0.97rem]"><f.icon className="mt-0.5 size-6 shrink-0 text-brass" aria-hidden /> {f.t}</li>
              ))}
            </ul>
          </div>
          <HeroCarousel />
        </div>
      </section>

      <section className="border-y border-line bg-white py-16 md:py-20">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2>Practice areas</h2>
            <p className="mt-4 max-w-[44ch] text-ink2">Court work and advisory work, handled by one team so your file never changes hands without a record.</p>
            <Link href="/practice-areas" className={`${btnAlt} mt-6`}>All practice areas <ArrowRight className="size-5" aria-hidden /></Link>
          </div>
          <ul className="border-t border-line">
            {areas.map((a) => (
              <li key={a.slug} className="border-b border-line">
                <Link href={`/practice-areas/${a.slug}`} className="group grid grid-cols-[52px_1fr_24px] items-start gap-4 py-6 hover:bg-paper md:px-3">
                  <span className="grid size-[52px] place-items-center rounded-full bg-brassl text-brass"><a.icon className="size-6" aria-hidden /></span>
                  <span>
                    <span className="block font-serif text-2xl leading-tight">{a.title}</span>
                    <span className="mt-1 block text-ink2">{a.short}</span>
                    <span className="mt-2 block text-sm text-ink2"><strong className="font-semibold text-ink">Typical documents:</strong> {a.docs.slice(0, 3).join(", ")}</span>
                  </span>
                  <ArrowRight className="mt-3 size-5 text-brass transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16`}>
          <CourtLadder />
          <div>
            <h2>One firm at every level of court</h2>
            <p className="mt-4 max-w-[52ch] text-ink2">A matter often moves upward. Because we appear at each level, your file and your advocate stay with you through an appeal.</p>
            <dl className="mt-6 grid gap-4">
              {levels.map((l) => (
                <div key={l.t} className="border-l-4 border-brass-soft pl-4"><dt className="font-semibold">{l.t}</dt><dd className="text-ink2">{l.d}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-mist/70 py-16 md:py-20">
        <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16`}>
          <div>
            <h2 className="flex items-center gap-3"><Bell className="size-8 text-brass" aria-hidden /> You hear about every hearing date</h2>
            <p className="mt-4 max-w-[54ch] text-ink2">Once your case is registered, you receive the case number. After each hearing we record the next date and remind you three times.</p>
            <ol className="mt-7 grid gap-4">
              {reminders.map((r, i) => (
                <li key={r.t} className="grid grid-cols-[40px_1fr] gap-4 rounded-xl border border-line bg-white p-5">
                  <span className="grid size-10 place-items-center rounded-full bg-ink font-semibold text-white">{i + 1}</span>
                  <div><h3 className="text-lg">{r.t}</h3><p className="text-ink2">{r.d}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <ReminderPhone />
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className={wrap}>
          <h2>What clients say</h2>
          <p className="mt-3 max-w-[60ch] text-ink2">Sample reviews shown for the demo. They will be replaced before the site goes live.</p>
          <ul className="mt-9 grid gap-5 md:grid-cols-3">
            {testimonials.map((t) => (
              <li key={t.n} className="flex flex-col rounded-2xl border border-line bg-paper p-6">
                <Quote className="size-8 text-brass-soft" aria-hidden />
                <blockquote className="mt-3 flex-1 text-[1.02rem]">{t.q}</blockquote>
                <p className="mt-5 border-t border-line pt-4"><span className="block font-semibold">{t.n}</span><span className="text-sm text-ink2">{t.r}</span></p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className={wrap}>
          <h2 className="max-w-[22ch]">From first meeting to closure</h2>
          <ol className="mt-9 grid gap-0 border-t-2 border-ink md:grid-cols-5">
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

      <section className="border-t border-line bg-white py-16 md:py-20">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
          <div>
            <h2>Questions we are asked</h2>
            <p className="mt-4 max-w-[40ch] text-ink2">Short answers to what clients ask before the first meeting.</p>
            <p className="mt-5 flex items-start gap-2.5 text-sm text-ink2"><ShieldCheck className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden /> General information only. It is not legal advice.</p>
            <Link href="/faq" className={`${btnAlt} mt-6`}>All questions</Link>
          </div>
          <div className="border-t border-line">
            {faq.slice(0, 4).map((f) => (
              <details key={f.q} className="border-b border-line py-4">
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold">{f.q}<ChevronDown className="chev size-5 shrink-0 text-brass transition-transform" aria-hidden /></summary>
                <p className="mt-2 max-w-[62ch] text-ink2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-16 md:py-20">
        <div className={wrap}>
          <h2>What we are expert at</h2>
          <p className="mt-3 max-w-[58ch] text-ink2">Five areas of work handled by one team — from a contested property suit to a company agreement.</p>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {expertise.map((e) => (
              <li key={e.title} className="flex flex-col gap-4 rounded-2xl border border-line bg-paper p-6">
                <span className="grid size-12 place-items-center rounded-full bg-brassl text-brass"><e.icon className="size-6" aria-hidden /></span>
                <div>
                  <h3 className="text-xl">{e.title}</h3>
                  <p className="mt-1.5 text-ink2">{e.desc}</p>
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
