"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CONTACT } from "@/content/m/company";
import { WhatsAppGlyph } from "./Icon";

// Floating WhatsApp button. On phones it steps aside while the hero (which has its own WhatsApp button)
// or a form is on screen, so it never covers the figures or the send button.
export function WhatsAppFloat() {
  const path = usePathname();
  const [away, setAway] = useState(false);
  useEffect(() => {
    const phone = window.matchMedia("(max-width: 720px)");
    const seen = new Set<Element>();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setAway(phone.matches && seen.size > 0);
    });
    document.querySelectorAll(".site main [data-wire=hero], .site main form").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  return (
    <a href={CONTACT.whatsapp} target="_blank" rel="noopener" aria-label="Chat with Marriotz on WhatsApp"
      style={{ position: "fixed", right: "1.25rem", bottom: "1.25rem", zIndex: 60, width: "3.5rem", height: "3.5rem", borderRadius: "50%",
        display: "grid", placeItems: "center", background: "#25d366", color: "#fff", boxShadow: "0 8px 24px rgb(37 211 102 / 0.4)",
        transition: "transform 0.3s, opacity 0.3s", transform: away ? "translateY(5rem)" : "none", opacity: away ? 0 : 1,
        pointerEvents: away ? "none" : "auto" }}>
      <WhatsAppGlyph />
    </a>
  );
}
