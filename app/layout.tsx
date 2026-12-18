import type { Metadata, Viewport } from "next";
import "./globals.css";
import { body, head, kannada } from "@/lib/fonts";
import { site } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: { siteName: "TNR Law Associates", type: "website", locale: "en_IN" },
  title: { default: "TNR Law Associates | Property litigation, legal opinion and drafting", template: "%s | TNR Law Associates" },
  description: "TNR Law Associates handles property litigation, legal opinions, legal drafting and corporate drafting in Bangalore, from lower courts to the Karnataka High Court.",
};
export const viewport: Viewport = { themeColor: "#4a2430" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable} ${kannada.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:p-3">Skip to content</a>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
