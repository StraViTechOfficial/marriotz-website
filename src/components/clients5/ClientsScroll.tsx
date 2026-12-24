"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Major clients. The heading is held by CSS sticky, so the page itself never stops. This adds:
// - each photo opens upward once, as its client arrives; photos then drift inside their frames
// - laptops: the right column travels a little further than the left
// Everything stands without it. Reduced motion: nothing here runs.
export function ClientsScroll() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-major]");
    if (!root) return;
    const mm = gsap.matchMedia();
    mm.add({ calm: "(prefers-reduced-motion: reduce)", wide: "(min-width: 900px)", any: "all" }, (c) => {
      const { calm, wide } = c.conditions as Record<string, boolean>;
      if (calm) return;
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root);
      cards.forEach((card, i) => {
        const shade = card.querySelector("[data-shade]"), lift = card.querySelector("[data-lift]"), img = card.querySelector("[data-drift]");
        gsap.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } });
        if (card.getBoundingClientRect().top > innerHeight * 0.95) // already on screen: leave it as it is
          gsap.timeline({ scrollTrigger: { trigger: card, start: "top 98%", once: true }, defaults: { duration: 0.9, ease: "power3.out", delay: wide && i % 2 ? 0.1 : 0 } })
            .fromTo(shade, { yPercent: 101 }, { yPercent: 0 }, 0).fromTo(lift, { yPercent: -101 }, { yPercent: 0 }, 0);
        if (wide && i % 2) gsap.fromTo(card, { y: 90 }, { y: -30, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);
  return null;
}
