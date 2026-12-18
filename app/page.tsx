import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bell, Check, ChevronDown, Quote, ShieldCheck } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import HeroCarousel from "@/components/HeroCarousel";
import { areas, faq, journey, levels, reminders, testimonials } from "@/lib/content";
import { team } from "@/lib/people";
import { btnAlt, wrap } from "@/lib/ui";
import highCourtCard from "@/public/images/supplied/high-court-practice.png";
import propertyCard from "@/public/images/supplied/property-litigation.png";
import opinionCard from "@/public/images/supplied/legal-opinion.png";
import draftingCard from "@/public/images/supplied/legal-drafting.png";
import corporateCard from "@/public/images/supplied/corporate-drafting.png";
import nonLitigationCard from "@/public/images/supplied/non-litigation.png";
import courtFacade from "@/public/images/supplied/karnataka-high-court.png";
import courtHierarchy from "@/public/images/supplied/court-hierarchy.png";
import hearingPhone from "@/public/images/supplied/hearing-updates-phone.png";

const cardImages = {
  "property-litigation": { img: propertyCard, alt: "Indian advocate reviewing property documents and plans" },
  "legal-opinion": { img: opinionCard, alt: "Lawyer examining documents at a desk" },
  "legal-drafting": { img: draftingCard, alt: "Advocate signing legal documents" },
  "corporate-drafting": { img: corporateCard, alt: "Legal professionals reviewing documents together" },
  "non-litigation": { img: nonLitigationCard, alt: "Advocate consulting with clients in an office" },
} as const;

type Expertise = { href: string; title: string; desc: string; offers: string[]; img: typeof propertyCard; alt: string };

const expertise: Expertise[] = [
  ...areas.map((a) => {
    const c = cardImages[a.slug as keyof typeof cardImages];
    return { href: `/practice-areas/${a.slug}`, title: a.title, desc: a.short, offers: a.handles.slice(0, 3), img: c.img, alt: c.alt };
  }),
  {
    href: "/practice-areas/property-litigation",
    title: "Karnataka High Court practice",
    desc: "Appeals, revisions and writ petitions before the Karnataka High Court in Bangalore.",
    offers: ["Regular and miscellaneous first appeals", "Revision and writ petitions", "Interim relief and stay applications"],
    img: highCourtCard,
    alt: "Karnataka High Court building seen through its gardens",
  },
];

export default function Home() {
  return (
    <>
      <HeroCarousel />

      <section className="bg-white py-16 md:py-20">
        <div className={wrap}>
          <div className="mx-auto max-w-[62ch] text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">Practice areas</p>
            <h2 className="mt-3">What we are expert at</h2>
            <p className="mt-4 text-ink2">Court work and advisory work, handled by one team in Bangalore, from a contested property suit to a company agreement.</p>
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {expertise.map((e) => (
              <li key={e.title} className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-paper">
                <Link href={e.href} className="flex flex-1 flex-col">
                  <div className="overflow-hidden">
                    <Image src={e.img} alt={e.alt} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-2xl">{e.title}</h3>
                    <p className="mt-2 text-ink2">{e.desc}</p>
                    <ul className="mt-4 grid gap-2 border-t border-line pt-4 text-[0.97rem]">
                      {e.offers.map((o) => (
                        <li key={o} className="flex items-start gap-2.5"><Check className="mt-1 size-4 shrink-0 text-brass" aria-hidden /> {o}</li>
                      ))}
                    </ul>
                    <span className="mt-auto flex items-center gap-2 pt-5 font-semibold text-brass">
                      Learn more <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="bangalore-heading">
        <figure className="relative">
          <Image
            src={courtFacade}
            alt="The red facade of the Karnataka High Court in Bangalore"
            sizes="100vw"
            className="aspect-[4/3] w-full object-cover object-[50%_35%] sm:aspect-[16/9] lg:aspect-[3/1]"
          />
          <figcaption className="absolute bottom-3 right-4 rounded bg-black/55 px-2.5 py-1 text-xs text-white backdrop-blur">
            Karnataka High Court, Bangalore
          </figcaption>
        </figure>
        <div className={`${wrap} grid gap-8 py-14 md:py-16 lg:grid-cols-[1fr_1.1fr] lg:gap-16`}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">About the firm</p>
            <h2 id="bangalore-heading" className="mt-3">Advocates in the city of the Karnataka High Court</h2>
          </div>
          <div className="space-y-4 text-ink2">
            <p>TNR Law Associates is a Bangalore law firm for property disputes, legal opinions and legal documents. Our advocates appear before the lower courts, the district and sessions courts, and the Karnataka High Court.</p>
            <p>Each matter has one advocate who is responsible for your file. We explain every step in plain words and send three reminders for every hearing date.</p>
            <Link href="/about" className={`${btnAlt} mt-2`}>About the firm <ArrowRight className="size-5" aria-hidden /></Link>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-16 md:py-20">
        <div className={wrap}>
          <div className="max-w-[60ch]">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">Our team</p>
            <h2 className="mt-3">The advocates on your matter</h2>
            <p className="mt-3 text-ink2">Demo photos shown for review. Names, enrolment numbers and qualifications will be confirmed before launch.</p>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {team.map((m) => (
              <li key={m.role} className="overflow-hidden rounded-2xl border border-line bg-paper">
                <Image src={m.photo} alt={`${m.role}, demo photo`} sizes="(min-width: 1024px) 270px, 50vw" placeholder="blur" className="aspect-[6/7] w-full object-cover object-top" />
                <div className="p-4 md:p-5">
                  <h3 className="text-lg md:text-xl">{m.role}</h3>
                  <p className="mt-1 text-sm text-ink2">{m.focus}</p>
                  <p className="mt-2 text-xs text-ink2/80">Name to be confirmed</p>
                </div>
              </li>
            ))}
          </ul>
          <Link href="/about#advocates" className={`${btnAlt} mt-8`}>Meet the team <ArrowRight className="size-5" aria-hidden /></Link>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16`}>
          <Image src={courtHierarchy} alt="Three steps showing lower courts, district and sessions courts, and the High Court" sizes="(min-width: 1024px) 560px, 100vw" className="h-auto w-full rounded-2xl" />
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
          <Image src={hearingPhone} alt="Case updates shown on a phone with reminders for the date set, the next day and 48 hours before a hearing" sizes="(min-width: 1024px) 420px, 80vw" className="mx-auto h-auto w-full max-w-[340px] lg:max-w-[420px]" />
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

      <CtaBand />
    </>
  );
}
