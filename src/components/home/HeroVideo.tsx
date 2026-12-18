"use client";
import { useEffect, useRef, useState } from "react";
import s from "./Hero.module.css";

type Connection = { saveData?: boolean; effectiveType?: string };

// Starts after the page has loaded. Never fetched with reduced motion, data saver or a 2G or 3G line. Stops while it is off the screen.
export function HeroVideo() {
  const [file, setFile] = useState<"hero" | "hero-tall">();
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tall = window.matchMedia("(max-width: 720px) and (orientation: portrait)");
    const line = (navigator as Navigator & { connection?: Connection }).connection;
    const slow = line?.saveData || /2g|3g/.test(line?.effectiveType ?? "");
    const choose = () => {
      setPlaying(false);
      setFile(still.matches || slow ? undefined : tall.matches ? "hero-tall" : "hero");
    };
    if (document.readyState === "complete") choose();
    else window.addEventListener("load", choose, { once: true });
    still.addEventListener("change", choose);
    tall.addEventListener("change", choose);
    return () => {
      window.removeEventListener("load", choose);
      still.removeEventListener("change", choose);
      tall.removeEventListener("change", choose);
    };
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    // A phone in low-power mode may refuse to play: the still picture simply stays.
    const seen = new IntersectionObserver(([e]) => (e.isIntersecting ? void v.play().catch(() => {}) : v.pause()));
    seen.observe(v);
    return () => seen.disconnect();
  }, [file]);

  if (!file) return null;
  return (
    <video key={file} ref={video} muted loop playsInline disablePictureInPicture tabIndex={-1} data-playing={playing || undefined} onPlaying={() => setPlaying(true)}>
      <source src={`/video/${file}-av1.mp4`} type='video/mp4; codecs="av01.0.08M.10"' />
      <source src={`/video/${file}.mp4`} type="video/mp4" />
    </video>
  );
}
