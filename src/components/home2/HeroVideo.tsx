"use client";
import { useEffect, useRef, useState } from "react";

const opening = () => "opening" in document.documentElement.dataset; // set by home3/opening.ts while it plays

type Connection = { saveData?: boolean; effectiveType?: string };

// The film behind the hero (founder's own film, 25 Dec 2026: digging, survey, approved drawing, the substation built and lit, the MEEP logo).
// Its files are film3*, made by tools/film-encode.mjs; the earlier films, film* and hero*, are still in public/video. A new film needs new file names: browsers keep these 30 days.
// Fetched after the page has loaded; never with reduced motion, data saver or
// a 2G/3G line; paused while off screen. While Home's opening plays it loads and waits on its first frame, then starts from there. The still picture under it stays when the video does not play.
export function HeroVideo({ className }: { className?: string }) {
  const [file, setFile] = useState<"film3" | "film3-phone">();
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const upright = window.matchMedia("(max-width: 899px) and (orientation: portrait)");
    const line = (navigator as Navigator & { connection?: Connection }).connection;
    const slow = line?.saveData || /2g|3g/.test(line?.effectiveType ?? "");
    const choose = () => {
      setPlaying(false);
      setFile(still.matches || slow ? undefined : upright.matches ? "film3-phone" : "film3");
    };
    if (document.readyState === "complete") choose();
    else window.addEventListener("load", choose, { once: true });
    still.addEventListener("change", choose);
    upright.addEventListener("change", choose);
    return () => {
      window.removeEventListener("load", choose);
      still.removeEventListener("change", choose);
      upright.removeEventListener("change", choose);
    };
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    let inView = false;
    const run = () => (inView && !document.hidden && !opening() ? void v.play().catch(() => {}) : v.pause());
    const seen = new IntersectionObserver((all) => { inView = all[all.length - 1].isIntersecting; run(); });
    seen.observe(v);
    // Phones stop the film when the visitor switches app; start it again when they come back
    document.addEventListener("visibilitychange", run);
    window.addEventListener("pageshow", run);
    window.addEventListener("openingend", run);
    return () => {
      seen.disconnect();
      document.removeEventListener("visibilitychange", run);
      window.removeEventListener("pageshow", run);
      window.removeEventListener("openingend", run);
    };
  }, [file]);

  if (!file) return null;
  return (
    <video key={file} ref={video} className={className} muted loop playsInline preload="auto" autoPlay={!opening()} disablePictureInPicture tabIndex={-1}
      style={{ opacity: playing ? 1 : 0 }} onPlaying={() => setPlaying(true)}>
      <source src={`/video/${file}-av1.mp4`} type='video/mp4; codecs="av01.0.08M.10"' />
      <source src={`/video/${file}.mp4`} type="video/mp4" />
    </video>
  );
}
