import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { LogoMark } from "@/components/Logo";
import { areas } from "@/lib/content";
import { firm } from "@/lib/site";
import { wrap } from "@/lib/ui";

export default function Footer() {
  const rows = [
    { icon: Phone, text: firm.phone },
    { icon: Mail, text: firm.email },
    { icon: MapPin, text: firm.address },
    { icon: Clock, text: firm.hours },
  ];
  const l = "underline-offset-4 hover:underline";
  return (
    <footer className="mt-auto border-t-4 border-brass-soft bg-mist py-14">
      <div className={`${wrap} grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1.2fr]`}>
        <div>
          <div className="flex items-center gap-3"><LogoMark /><span className="font-serif text-xl">TNR Law Associates</span></div>
          <p className="mt-4 max-w-[34ch] text-ink2">Property litigation, legal opinion and drafting, from the lower courts to the High Court.</p>
        </div>
        <div>
          <h2 className="mb-3 text-lg">Practice areas</h2>
          <ul className="grid gap-2">{areas.map((a) => <li key={a.slug}><Link href={`/practice-areas/${a.slug}`} className={l}>{a.title}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className="mb-3 text-lg">The firm</h2>
          <ul className="grid gap-2">
            {[["/about", "About"], ["/faq", "FAQ"], ["/appointment", "Book an appointment"], ["/contact", "Contact"], ["/privacy", "Privacy notice"]].map(([h, t]) => (
              <li key={h}><Link href={h} className={l}>{t}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-lg">Contact</h2>
          <ul className="grid gap-2.5">{rows.map((r) => <li key={r.text} className="flex gap-2.5"><r.icon className="mt-1 size-5 shrink-0 text-brass" aria-hidden /> {r.text}</li>)}</ul>
          {firm.isPlaceholder && <p className="mt-3 text-sm text-ink2">Demo details. The firm will confirm the real ones.</p>}
        </div>
        <p className="border-t border-line pt-6 text-sm text-ink2 md:col-span-4">
          This website gives general information about the firm and is not legal advice. Reading it does not create an advocate-client relationship. © 2026 TNR Law Associates.
          <span className="mt-2 block">Photos: &ldquo;High Court Of Karnataka In Bengaluru&rdquo; by Vivek Urs and &ldquo;Karnataka High Court &ndash; June 2019&rdquo; by Rehman Abubakr, <a href="https://commons.wikimedia.org/wiki/Category:Karnataka_High_Court" className={l}>Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" className={l}>CC BY-SA 4.0</a>. Vidhana Soudha panorama and portico by iMahesh, <a href="https://commons.wikimedia.org/wiki/Category:Vidhana_Soudha" className={l}>Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" className={l}>CC BY-SA 4.0</a>. &ldquo;Vidhana Soudha, 14 February 2022&rdquo; by Wilhelm Tell DCCXLVI, CC0. Chambers photo by kaboompics, hero consultation and advocate photos by Pavel Danilyuk, and the law-book photo by Mikhail Nilov, <a href="https://www.pexels.com" className={l}>Pexels</a>. Remaining stock photos from <a href="https://unsplash.com" className={l}>Unsplash</a>.</span>
        </p>
      </div>
    </footer>
  );
}
