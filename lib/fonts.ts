import { Newsreader, Noto_Sans_Kannada, Public_Sans } from "next/font/google";

export const head = Newsreader({ subsets: ["latin"], variable: "--font-head", weight: ["400", "500", "600"], display: "swap" });
export const body = Public_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
export const kannada = Noto_Sans_Kannada({ subsets: ["kannada"], variable: "--font-kannada", weight: ["400", "600"], display: "swap" });
