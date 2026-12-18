"use client";
import { useEffect, useRef, useState } from "react";

type Connection = { saveData?: boolean; effectiveType?: string };

// The film behind the hero. Fetched after the page has loaded; never with reduced motion, data saver or
// a 2G/3G line; paused while off screen. The still picture under it stays when the video does not play.
export function HeroVideo({ className }: { className?: string }) {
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
    const seen = new IntersectionObserver(([e]) => (e.isIntersecting ? void v.play().catch(() => {}) : v.pause()));
    seen.observe(v);
    return () => seen.disconnect();
  }, [file]);

  if (!file) return null;
  return (
    <video key={file} ref={video} className={className} muted loop playsInline autoPlay disablePictureInPicture tabIndex={-1}
      poster="/video/still.jpg" style={{ opacity: playing ? 1 : 0 }} onPlaying={() => setPlaying(true)}>
      <source src={`/video/${file}-av1.mp4`} type='video/mp4; codecs="av01.0.08M.10"' />
      <source src={`/video/${file}.mp4`} type="video/mp4" />
    </video>
  );
}
