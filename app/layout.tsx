import type { Metadata, Viewport } from "next";
import { Cinzel, EB_Garamond } from "next/font/google";
import "./globals.css";
const display = Cinzel({ subsets: ["latin"], variable: "--display" });
const body = EB_Garamond({ subsets: ["latin"], variable: "--body" });
export const metadata: Metadata = { title: "THE DARK DECK", description: "The universe has a bad sense of humor." };
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#070504" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${display.variable} ${body.variable}`}><body>{children}</body></html>;
}
