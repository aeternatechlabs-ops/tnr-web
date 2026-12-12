import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { btn, wrap } from "@/lib/ui";

export default function CtaBand({ title = "Speak with an advocate about your matter." }: { title?: string }) {
  return (
    <section className="py-14 md:py-16">
      <div className={wrap}>
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#e3d3b4] bg-brassl p-8 md:flex-row md:items-center md:p-10">
          <div>
            <h2 className="max-w-[24ch] text-3xl">{title}</h2>
            <p className="mt-2 max-w-[52ch] text-ink2">Send a request. Our team will call you to confirm a time.</p>
          </div>
          <Link href="/appointment" className={btn}><CalendarDays className="size-5" aria-hidden /> Book an appointment</Link>
        </div>
      </div>
    </section>
  );
}
