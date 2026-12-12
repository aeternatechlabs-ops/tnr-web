import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import { btn, wrap } from "@/lib/ui";

export default function NotFound() {
  return (
    <>
      <PageIntro title="Page not found" lead="The page you asked for does not exist. Use the menu, or return to the home page." />
      <div className={`${wrap} py-10`}><Link href="/" className={btn}>Go to home page</Link></div>
    </>
  );
}
