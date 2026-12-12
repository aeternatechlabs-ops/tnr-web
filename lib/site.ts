export const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

// Demo details. Replace with the firm's confirmed details before launch.
export const firm = {
  name: "TNR Law Associates",
  phone: "+91 00000 00000",
  email: "contact@tnrlaw.example",
  address: "Office address to be confirmed",
  hours: "Office hours to be confirmed",
  isPlaceholder: true,
};

export const nav = [
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export const pages = ["", "/practice-areas", "/about", "/faq", "/appointment", "/contact", "/privacy"];
