"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import s from "./Journey.module.css";

// The distance the line slides is set in the stylesheet, where the layout is known; the marker carries it here.
export function JourneyMotion() {
  const mark = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const root = mark.current?.parentElement;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(root);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const stage = root.firstElementChild as HTMLElement;
      const layers = gsap.utils.toArray<HTMLElement>("[data-depth]", stage);
      const live = stage.querySelector("[data-live]")!;
      const travel = () => mark.current?.offsetWidth ?? 0;
      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true },
      });
      for (const layer of layers) timeline.to(layer, { x: () => -travel() * Number(layer.dataset.depth), duration: 0.8 }, 0);
      // Two opposite slides uncover the live wires without repainting them. Starts slowly at the horizon,
      // as something approaching at a steady speed does.
      timeline
        .fromTo(live, { x: 0, xPercent: -80 }, { xPercent: 0, duration: 0.62, ease: "power2.in" }, 0.04)
        .fromTo(live.firstElementChild, { x: 0, xPercent: 80 }, { xPercent: 0, duration: 0.62, ease: "power2.in" }, 0.04)
        .to({}, { duration: 0.2 }, 0.8);
    });
    return () => media.revert();
  }, []);
  return <span ref={mark} className={s.measure} aria-hidden="true" />;
}
