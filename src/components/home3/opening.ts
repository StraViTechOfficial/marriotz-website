/*
  Home's opening: a line, the screen parts, the MEEP logo, then through its bolt into the page.
  Runs before the first paint, straight from the HTML (ui/HeadScript.tsx), so the page never flashes first. It draws on one canvas
  laid over the finished page and touches nothing else: the page, its film and its text load and run underneath as always.
  Plays when a visitor lands on Home, once per tab. Any click, key, scroll or touch ends it. Not with reduced motion, a
  "#" address or a page restored part way down. To see it again: /?opening
*/
const SCRIPT = String.raw`(() => {
  const root = document.documentElement, ends = ["pointerdown", "keydown", "wheel", "touchstart", "pagehide"];
  let cv, raf = 0;
  const end = () => { cancelAnimationFrame(raf); cv && cv.remove(); cv = null; ends.forEach((e) => removeEventListener(e, end, true));
    if ("opening" in root.dataset) { delete root.dataset.opening; dispatchEvent(new Event("openingend")); } }; // the hero film starts here (HeroVideo.tsx)
  try {
    const again = /[?&]opening\b/.test(location.search);
    let seen = false;
    try { seen = !!sessionStorage.getItem("opening"); sessionStorage.setItem("opening", "1"); } catch {}
    if ((seen && !again) || location.hash || scrollY > 0 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // The letters as shapes, read off public/logo.png edge by edge, on its own pixel grid: 343 x 92, from 46, 2
    const letters = new Path2D("M46 2H78.4L88.7 54.5L99.2 2H131V94H108V52L108.9 31L96.6 94H78.2L66.3 31L67 52V94H46Z" +
      "M196.5 2H229.6L226.4 18.6H188.4ZM201.6 38.4H218.6L215.8 55H188.6ZM182.6 61.4L179.9 75.6H215.9L212.6 93.4H153.4Z" +
      "M244 2H305.4V24H266.8V37H299.6V58H266.8V72H306.3V94H244Z" +
      "M326 2H367C381 2 389 15 389 33C389 51 381 64 367 64H349V94H326ZM349 24V43H358C363 43 365 39 365 33.5C365 28 363 24 358 24Z");
    const bolt = new Path2D("M159 0L191.3 0L174.7 37L196 37.5L145 93.5L161 49.7L143 49.7Z");
    const midX = 217.5, midY = 47, inX = 167.8, inY = 43.2, room = 8.6; // the logo's middle; the widest place inside the bolt, and how wide
    const AMBER = "#fca80c", BLACK = "#0c0d0e", GREY = "#c0c0c0"; // --brand, --black, the bolt as on the dark logo
    const LINE = [80, 480], PART = [500, 980], GROW = [1330, 2300];
    const seg = (t, [a, b]) => Math.min(1, Math.max(0, (t - a) / (b - a))), mix = (a, b, k) => a + (b - a) * k;
    const slow = (x) => (x < 0.5 ? 8 * x ** 4 : 1 - (2 - 2 * x) ** 4 / 2), soft = (x) => (x < 0.5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2);

    cv = document.createElement("canvas");
    cv.setAttribute("aria-hidden", "true");
    cv.style.cssText = "position:fixed;inset:0;z-index:2147483000;width:100%;height:100%;display:block";
    root.dataset.opening = ""; // the hero film loads but waits
    root.append(cv); // beside <body>, out of React's way
    const c = cv.getContext("2d"), dpr = Math.min(2, devicePixelRatio || 1);
    let W = 0, H = 0;
    const draw = (t) => {
      if (W !== cv.clientWidth || H !== cv.clientHeight) { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; } // phones settle their size while loading
      const x = W / 2, y = H / 2, small = (W < 700 ? W * 0.76 : Math.min(W * 0.46, H * 1.05)) / 343, big = Math.hypot(W, H) / 2 / room;
      const part = slow(seg(t, PART)), g = seg(t, GROW), k = soft(seg(t, [GROW[0], GROW[0] + 480]));
      const half = H * 0.3 * part + seg(t, [GROW[0], GROW[0] + 520]) ** 3 * H * 0.24; // the two lines, up and down from the middle
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.globalAlpha = 1; c.globalCompositeOperation = "source-over";
      c.fillStyle = BLACK; c.clearRect(0, 0, W, H); c.fillRect(0, 0, W, H);
      if (part > 0) {
        const s = small * (big / small) ** Math.min(1, g ** 1.9 * (1.9 - 0.9 * g));
        c.save(); c.beginPath(); c.rect(0, y - half, W, half * 2); c.clip();
        c.translate(mix(x + (inX - midX) * small, x, k), mix(y + (inY - midY) * small, y, k)); c.scale(s, s); c.translate(-inX, -inY);
        c.fillStyle = AMBER; c.fill(letters);
        const grey = 1 - seg(t, [GROW[0] - 60, GROW[0] + 300]);
        if (grey < 1) { c.globalCompositeOperation = "destination-out"; c.fill(bolt); c.globalCompositeOperation = "source-over"; } // the page shows through
        c.globalAlpha = grey; c.fillStyle = GREY; c.fill(bolt); c.restore();
      }
      c.fillStyle = AMBER;
      const w = slow(seg(t, LINE)) * W;
      if (half < 1) c.fillRect(x - w / 2, y - 1.5, w, 3);
      else if (half < y + 4) { c.fillRect(0, y - half - 1.5, W, 3); c.fillRect(0, y + half - 1.5, W, 3); }
    };
    let t = 0, last = 0;
    const tick = (now) => {
      try {
        if (last) t += Math.min(50, now - last); // a busy moment while the page loads pauses it instead of skipping ahead
        last = now;
        if (t >= GROW[1] || scrollY > 4) return end();
        draw(t); raf = requestAnimationFrame(tick);
      } catch { end(); }
    };
    draw(0); raf = requestAnimationFrame(tick);
    setTimeout(end, 6000); // whatever happens, the page is never left covered
    ends.forEach((e) => addEventListener(e, end, { capture: true, passive: true }));
  } catch { end(); }
})();`;

/** As sent to the browser: without comments and indents. */
export const OPENING = SCRIPT.replace(/ *\/\/ .*$/gm, "").replace(/^\s+/gm, "");
