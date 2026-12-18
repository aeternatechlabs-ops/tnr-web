"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CalendarDays, ChevronDown, Clock, Menu, Phone, X } from "lucide-react";
import { LogoMark } from "@/components/Logo";
import { areas } from "@/lib/content";
import { firm, nav } from "@/lib/site";
import { btn, wrap } from "@/lib/ui";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    const onClick = (e: MouseEvent) => { if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenu(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("click", onClick); };
  }, []);

  const close = () => { setOpen(false); setMenu(false); };
  const link = "font-medium text-ink2 underline-offset-8 decoration-brass decoration-2 hover:text-ink aria-[current=page]:text-ink aria-[current=page]:underline";
  const inAreas = path.startsWith("/practice-areas");

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur">
      <div className="hidden border-b border-line bg-mist text-sm text-ink2 md:block">
        <div className={`${wrap} flex min-h-9 items-center justify-between`}>
          <span className="flex items-center gap-2"><Clock className="size-4" aria-hidden /> {firm.hours}</span>
          <span className="flex items-center gap-2"><Phone className="size-4" aria-hidden /> {firm.phone}</span>
        </div>
      </div>
      <div className={`${wrap} flex min-h-[72px] items-center justify-between gap-4`}>
        <Link href="/" onClick={close} className="flex items-center gap-3" aria-label={`${firm.name} home`}>
          <LogoMark className="h-14 w-auto md:h-16" />
          <span className="border-l border-line pl-3 font-serif text-lg font-medium leading-none tracking-wide text-ink md:text-xl">LAW ASSOCIATES<span className="mt-1.5 block font-sans text-[0.7rem] font-normal tracking-normal text-ink2">Advocates and legal consultants</span></span>
        </Link>
        <button className="rounded-md border border-line p-2.5 md:hidden" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
        <nav id="nav" aria-label="Main" className={`${open ? "flex" : "hidden"} absolute left-0 top-full max-h-[80vh] w-full flex-col gap-4 overflow-auto border-b border-line bg-white p-5 md:static md:flex md:max-h-none md:w-auto md:flex-row md:items-center md:gap-7 md:overflow-visible md:border-0 md:bg-transparent md:p-0`}>
          <Link href="/" onClick={close} aria-current={path === "/" ? "page" : undefined} className={link}>Home</Link>
          <div ref={menuRef} className="relative">
            <button type="button" aria-expanded={menu} aria-controls="areas-menu" onClick={() => setMenu(!menu)} className={`${link} flex items-center gap-1.5 ${inAreas ? "text-ink underline" : ""}`}>
              Practice areas <ChevronDown className={`size-4 transition-transform ${menu ? "rotate-180" : ""}`} aria-hidden />
            </button>
            <ul id="areas-menu" hidden={!menu} className="mt-2 grid gap-1 rounded-xl border border-line bg-white p-2 md:absolute md:left-0 md:top-full md:z-40 md:mt-3 md:w-72 md:shadow-xl">
              {areas.map((a) => (
                <li key={a.slug}>
                  <Link href={`/practice-areas/${a.slug}`} onClick={close} className="flex items-center gap-3 rounded-md px-3 py-2.5 hover:bg-mist">
                    <a.icon className="size-5 text-brass" aria-hidden /> {a.title}
                  </Link>
                </li>
              ))}
              <li className="border-t border-line pt-1"><Link href="/practice-areas" onClick={close} className="block rounded-md px-3 py-2.5 font-semibold hover:bg-mist">All practice areas</Link></li>
            </ul>
          </div>
          {nav.map((l) => (
            <Link key={l.href} href={l.href} onClick={close} aria-current={path === l.href ? "page" : undefined} className={link}>{l.label}</Link>
          ))}
          <Link href="/appointment" className={btn} onClick={close}><CalendarDays className="size-5" aria-hidden /> Book an appointment</Link>
        </nav>
      </div>
    </header>
  );
}
