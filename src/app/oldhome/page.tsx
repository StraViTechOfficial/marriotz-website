import { Hero } from "@/components/home/Hero";
import { Trust } from "@/components/home/Trust";

export default function Home() {
  return (
    <main>
      <Hero />
      <Trust />
      {/* Temporary: room to scroll. Section 4 replaces it. */}
      <div style={{ height: "60svh" }} />
    </main>
  );
}
