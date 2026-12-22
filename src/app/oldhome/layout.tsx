import { Header } from "@/components/site/Header";

// The first Home (navbar, hero, trust strip), kept for reference while the v2 site is built.
export default function OldHomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
    </>
  );
}
