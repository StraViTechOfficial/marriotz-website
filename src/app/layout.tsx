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
  title: { default: "Marriotz Electromech & Engineering Projects | Turnkey Electrical Contractor, Pune", template: "%s | Marriotz" },
  description:
    "Marriotz is a turnkey electrical contractor in Pune. Design, supply, installation, testing and commissioning of substations, lines, panels, solar and building wiring.",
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
