import type { Metadata } from "next";
import { PhoneCall, ShieldCheck, UserCheck } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import PageIntro from "@/components/PageIntro";
import { wrap } from "@/lib/ui";

export const metadata: Metadata = { title: "Book an appointment", description: "Request an appointment with an advocate at TNR Law Associates." };

const next = [
  { icon: PhoneCall, t: "We call you", d: "Our team calls to confirm a time that suits you." },
  { icon: UserCheck, t: "You meet an advocate", d: "You explain the problem and we tell you the options." },
  { icon: ShieldCheck, t: "Your details stay private", d: "Only the staff who handle enquiries see this form." },
];

export default function Appointment() {
  return (
    <>
      <PageIntro title="Book an appointment" lead="Tell us a little about your matter. Our team will call you to confirm a time." />
      <section className="py-12 md:py-16">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14`}>
          <EnquiryForm />
          <aside className="grid content-start gap-5">
            <h2 className="text-2xl">What happens next</h2>
            <ul className="grid gap-4">
              {next.map((n) => (
                <li key={n.t} className="grid grid-cols-[48px_1fr] gap-4 rounded-xl border border-line bg-white p-5">
                  <span className="grid size-12 place-items-center rounded-full bg-brassl text-brass"><n.icon className="size-6" aria-hidden /></span>
                  <div><h3 className="text-lg">{n.t}</h3><p className="text-ink2">{n.d}</p></div>
                </li>
              ))}
            </ul>
            <p className="text-sm text-ink2">This form is an enquiry only. Sending it does not create an advocate-client relationship, and the website cannot give legal advice.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
