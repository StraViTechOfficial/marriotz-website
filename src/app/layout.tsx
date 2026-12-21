import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "@/styles/tokens.css";
import "@/styles/base.css";

const mona = localFont({
  src: "../fonts/mona-sans.woff2",
  weight: "200 900",
  variable: "--font-mona",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

export const metadata: Metadata = {
  title: { default: "HT/LT Electrical Contractor in Pune, All India | Marriotz", template: "%s | Marriotz" },
  description:
    "Licensed electrical contractor in Pune for HT/LT work, substations up to 220 kV, panels, MSEDCL liaisoning and maintenance. Serving sites across India.",
  robots: { index: false, follow: false }, // until launch
};
export const viewport: Viewport = { themeColor: "#171a1c" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={mona.variable} suppressHydrationWarning /* the About page marks <html> before paint so its head opens without a flash */>
      <body>
        {children}
      </body>
    </html>
  );
}
