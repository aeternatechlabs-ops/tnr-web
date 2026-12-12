import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, Clock, Mail, MapPin, Phone } from "lucide-react";
import PageIntro from "@/components/PageIntro";
import { firm } from "@/lib/site";
import { btn, wrap } from "@/lib/ui";

export const metadata: Metadata = { title: "Contact", description: "How to contact TNR Law Associates." };

const rows = [
  { icon: Phone, t: "Phone", d: firm.phone },
  { icon: Mail, t: "Email", d: firm.email },
  { icon: MapPin, t: "Office", d: firm.address },
  { icon: Clock, t: "Hours", d: firm.hours },
];

export default function Contact() {
  return (
    <>
      <PageIntro title="Contact us" lead="Call, write, or request an appointment and our team will call you." />
      <section className="py-12 md:py-16">
        <div className={`${wrap} grid gap-10 lg:grid-cols-2 lg:gap-14`}>
          <div>
            <ul className="border-t border-line">
              {rows.map((r) => (
                <li key={r.t} className="grid grid-cols-[52px_1fr] gap-4 border-b border-line py-5">
                  <span className="grid size-12 place-items-center rounded-full bg-brassl text-brass"><r.icon className="size-6" aria-hidden /></span>
                  <div><h2 className="text-xl">{r.t}</h2><p className="text-ink2">{r.d}</p></div>
                </li>
              ))}
            </ul>
            {firm.isPlaceholder && <p className="mt-4 text-sm text-ink2">These are demo details. The firm will confirm the real ones before launch.</p>}
            <Link href="/appointment" className={`${btn} mt-6`}><CalendarDays className="size-5" aria-hidden /> Book an appointment</Link>
          </div>
          <div role="img" aria-label="Map placeholder" className="grid min-h-[320px] place-items-center rounded-2xl border border-dashed border-[#8a97aa] bg-mist p-6 text-center text-ink2">
            <div><MapPin className="mx-auto size-10 text-brass" aria-hidden /><p className="mt-3 font-semibold text-ink">Map to be added</p><p>An embedded map goes here once the office address is confirmed.</p></div>
          </div>
        </div>
      </section>
    </>
  );
}
