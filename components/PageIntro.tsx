import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { wrap } from "@/lib/ui";

type Crumb = { href: string; label: string };

export default function PageIntro({ title, lead, crumbs = [] }: { title: string; lead: string; crumbs?: Crumb[] }) {
  return (
    <section className="border-b border-line bg-gradient-to-b from-white to-mist/60 py-12 md:py-16">
      <div className={wrap}>
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-ink2">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link href="/" className="underline-offset-4 hover:underline">Home</Link></li>
            {crumbs.map((c) => (
              <li key={c.href} className="flex items-center gap-1.5"><ChevronRight className="size-4" aria-hidden /><Link href={c.href} className="underline-offset-4 hover:underline">{c.label}</Link></li>
            ))}
            <li className="flex items-center gap-1.5"><ChevronRight className="size-4" aria-hidden /><span aria-current="page" className="font-medium text-ink">{title}</span></li>
          </ol>
        </nav>
        <h1 className="max-w-[20ch]">{title}</h1>
        <p className="mt-4 max-w-[60ch] text-lg text-ink2">{lead}</p>
      </div>
    </section>
  );
}
