"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CONTACT } from "@/content/m/company";
import { WhatsAppGlyph } from "./Icon";
import s from "./WhatsAppFloat.module.css";

// Floating WhatsApp button. On phones it steps aside while someone reads down the page, and while a form or the footer
// or another WhatsApp link is on screen, so it never covers what they are reading or the send button.
export function WhatsAppFloat() {
  const path = usePathname();
  const [away, setAway] = useState(false);
  useEffect(() => {
    const seen = new Set<Element>();
    let last = scrollY, down = false, raf = 0;
    const set = () => setAway(seen.size > 0 || down);
    const read = () => {
      raf = 0;
      const y = scrollY;
      if (Math.abs(y - last) < 12) return; // a resting thumb is not a swipe
      down = y > last && y > 80; last = y; set();
    };
    const scroll = () => { raf ||= requestAnimationFrame(read); };
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      set();
    });
    document.querySelectorAll(".site main form, .site main a[href*=\"wa.me\"], .site > footer").forEach((el) => io.observe(el));
    addEventListener("scroll", scroll, { passive: true });
    setAway(false);
    return () => { io.disconnect(); cancelAnimationFrame(raf); removeEventListener("scroll", scroll); };
  }, [path]);
  return (
    <a className={s.float} data-away={away || undefined} href={CONTACT.whatsapp} target="_blank" rel="noopener" aria-label="Chat with Marriotz on WhatsApp">
      <WhatsAppGlyph />
    </a>
  );
}
