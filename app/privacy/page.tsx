import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import { wrap } from "@/lib/ui";

export const metadata: Metadata = { title: "Privacy notice", description: "How TNR Law Associates uses the details you send through its website." };

const items = [
  ["What we collect", "Your name, phone number, email, area of law, preferred date and message, only when you send the appointment form."],
  ["Why we collect it", "To contact you about your enquiry and arrange an appointment. We do not use it for anything else."],
  ["Who sees it", "Only the firm staff who handle enquiries. We do not sell your details."],
  ["How long we keep it", "Retention period to be confirmed by the firm."],
  ["Your rights", "You can ask us to correct or delete your details. Write to the email address on the contact page."],
];

export default function Privacy() {
  return (
    <>
      <PageIntro title="Privacy notice" lead="Draft for the firm to review with its lawyers before publishing." />
      <section className="py-12">
        <div className={`${wrap} max-w-3xl`}>
          {items.map(([h, p]) => (<div key={h} className="mb-7"><h2 className="mb-1 text-2xl">{h}</h2><p className="text-ink2">{p}</p></div>))}
        </div>
      </section>
    </>
  );
}
