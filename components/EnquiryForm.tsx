"use client";
import { useRef, useState } from "react";
import { Check, CircleAlert, CircleCheck } from "lucide-react";
import { areas } from "@/lib/content";
import { btn, field } from "@/lib/ui";

const label = "grid gap-1.5 font-semibold";

export default function EnquiryForm({ defaultArea = "" }: { defaultArea?: string }) {
  const ref = useRef<HTMLFormElement>(null);
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setDone(false);
    const f = e.currentTarget;
    const d = Object.fromEntries(new FormData(f)) as Record<string, string>;
    const phone = (d.phone || "").replace(/[\s-]/g, "");
    const fail = (m: string, n: string) => { setErr(m); (f.elements.namedItem(n) as HTMLElement)?.focus(); };
    if (!d.name?.trim()) return fail("Enter your full name.", "name");
    if (!/^(\+91)?[6-9]\d{9}$/.test(phone)) return fail("Enter a valid 10-digit Indian mobile number.", "phone");
    if (!d.area) return fail("Choose an area of law.", "area");
    if (!d.consent) return fail("Tick the consent box so we can contact you.", "consent");
    setErr(""); setBusy(true);
    try {
      const r = await fetch("/api/enquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...d, phone }) });
      if (!r.ok) throw new Error();
      ref.current?.reset(); setDone(true);
    } catch { setErr("We could not send your enquiry. Please try again."); }
    setBusy(false);
  }

  return (
    <form ref={ref} onSubmit={submit} noValidate className="grid gap-5 rounded-2xl border border-line bg-white p-6 md:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <label className={label}>Full name<input name="name" autoComplete="name" required className={field} /></label>
        <label className={label}>Mobile number<input name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="10-digit number" className={field} /></label>
      </div>
      <label className={label}>Email (optional)<input name="email" type="email" autoComplete="email" className={field} /></label>
      <div className="grid gap-5 md:grid-cols-2">
        <label className={label}>Area of law
          <select name="area" required className={field} defaultValue={defaultArea}>
            <option value="" disabled>Choose one</option>
            {areas.map((a) => <option key={a.slug} value={a.title}>{a.title}</option>)}
          </select>
        </label>
        <label className={label}>Preferred date<input name="date" type="date" className={field} /></label>
      </div>
      <label className={label}>Short message (optional)<textarea name="msg" rows={4} className={field} /></label>
      <label className="flex items-start gap-3 font-normal">
        <input name="consent" type="checkbox" className="mt-1.5 size-5 accent-[#1b2a41]" />
        <span>I agree that TNR Law Associates may use these details to contact me about this enquiry.</span>
      </label>
      {err && <p role="alert" className="flex items-start gap-2 rounded-md bg-[#fdecec] p-3 text-[#9b1c1c]"><CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden /> {err}</p>}
      <button type="submit" disabled={busy} className={btn}><Check className="size-5" aria-hidden /> {busy ? "Sending" : "Send request"}</button>
      {done && <p role="status" className="flex items-start gap-2 rounded-md border border-[#9ad3b9] bg-[#e4f4ec] p-3.5 text-[#14583f]"><CircleCheck className="mt-0.5 size-5 shrink-0" aria-hidden /> Thank you. We have received your request and will call you to confirm a time.</p>}
    </form>
  );
}
