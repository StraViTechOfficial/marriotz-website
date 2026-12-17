import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import "@/styles/tokens.css";
import "@/styles/base.css";

const anek = localFont({
  src: "../fonts/anek-latin.woff2",
  weight: "100 800",
  variable: "--font-anek",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});
const hind = localFont({
  src: [
    { path: "../fonts/hind-400.woff2", weight: "400" },
    { path: "../fonts/hind-500.woff2", weight: "500" },
    { path: "../fonts/hind-600.woff2", weight: "600" },
  ],
  variable: "--font-hind",
});

export const metadata: Metadata = {
  title: "Turnkey electrical contractor in Pune, 132 kV to 230 V | Marriotz",
  description:
    "Marriotz builds tower lines, substations, cabling and building wiring in Maharashtra, and takes the drawings through approval to charging permission.",
  robots: { index: false, follow: false }, // until launch
};
export const viewport: Viewport = { themeColor: "#f3f3f0" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${anek.variable} ${hind.variable}`}>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
