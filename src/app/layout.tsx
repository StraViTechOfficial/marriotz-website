import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { PAGES, SITE_NAME } from "@/content/m/seo";
import { robotsMeta, SITE_URL } from "@/lib/seo/site";
import "@/styles/tokens.css";
import "@/styles/base.css";

const mona = localFont({
  src: "../fonts/mona-sans.woff2",
  weight: "200 900",
  variable: "--font-mona",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: { default: PAGES["/"].title, template: `%s | ${SITE_NAME}` },
  description: PAGES["/"].description,
  robots: robotsMeta(), // out of search engines until launch: SITE_LIVE in docs/seo.md
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION }, // only if Search Console is not verified through DNS
  formatDetection: { telephone: false },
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
