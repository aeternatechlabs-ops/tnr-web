import Image from "next/image";

export function Logo({ className = "h-28 w-auto" }: { className?: string }) {
  return <Image src="/tnr-logo.png" alt="TNR Law Associates, Trusted Legal Partners for Life and Business" width={900} height={693} className={className} />;
}

export function LogoMark({ className = "h-14 w-auto" }: { className?: string }) {
  return <Image src="/tnr-mark.png" alt="" width={640} height={532} priority className={className} />;
}
