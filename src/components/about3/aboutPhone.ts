import gsap from "gsap";

// About on phones and small tablets (below 900 px). The page is readable without it; this adds:
// - head: the photos are a pile. The top one follows the finger and flies off, the next grows into its place
// - our company: "Show more" opens the second paragraph and the facts
// - mission, vision, commitment: three panels swiped sideways, the dark block on the tabs follows the finger. No timer
// - values: four photo bands, one open at a time. Team: tabs
// - entrances move only, they never fade, so a fast swipe cannot show an empty screen
const pad = (n: number) => String(n).padStart(2, "0");

export function aboutPhone(root: HTMLElement) {
  const smooth = matchMedia("(prefers-reduced-motion: no-preference)").matches;
  const off = new AbortController(), on = { signal: off.signal };
  const offs: (() => void)[] = [];
  const all = (q: string, from: Element = root) => [...from.querySelectorAll<HTMLElement>(q)];
  const rise = (el: Element, delay = 0, y = 18) => smooth && el.animate([{ transform: `translateY(${y}px)` }, { transform: "none" }], { duration: 500, delay, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" });

  root.dataset.ready = "";
  delete document.documentElement.dataset.aboutJs;

  // ---- head: the pile. `at.pos` is one number: 2.3 = photo 3 on top, a third of the way to photo 4 ----
  const deck = root.querySelector<HTMLElement>("[data-deck]");
  if (deck) {
    const cards = all("[data-card]", deck), n = cards.length;
    const cap = deck.querySelector<HTMLElement>("[data-deck-cap]")!, no = deck.querySelector<HTMLElement>("[data-deck-no]")!;
    const at = { pos: 0, fan: smooth ? 0 : 1 };
    let shown = -1, goal = 0, touched = false;
    const draw = () => {
      cards.forEach((c, i) => {
        let d = (((i - at.pos) % n) + n) % n;
        if (d > n - 1) d -= n; // this one is on its way out to the left
        const deep = Math.max(d, 0) * at.fan;
        c.style.transform = d < 0 ? `translateX(${d * 114}%) rotate(${d * 7}deg)` : `translateX(${deep * 14}px) scale(${1 - deep * 0.07})`;
        c.style.zIndex = String(d < 0 ? n + 1 : n - Math.ceil(d));
        c.style.opacity = d <= 2 ? "1" : String(Math.max(0, 3 - d));
        c.style.setProperty("--shade", String(Math.min(Math.max(d, 0), 2) * 0.24));
      });
      const k = ((Math.round(at.pos) % n) + n) % n;
      if (k === shown) return;
      const first = shown < 0;
      shown = k;
      cards.forEach((c, i) => (i === k ? c.removeAttribute("aria-hidden") : c.setAttribute("aria-hidden", "true")));
      cap.textContent = cards[k].querySelector("img")?.alt ?? "";
      no.textContent = `${pad(k + 1)} / ${pad(n)}`;
      if (!first) rise(cap, 0, 8);
    };
    const go = (to: number, duration = 0.45) => { goal = to; gsap.killTweensOf(at); at.fan = 1; gsap.to(at, { pos: to, duration: smooth ? duration : 0, ease: "power3.out", onUpdate: draw, onComplete: draw }); };
    draw();
    if (smooth) {
      gsap.to(at, { fan: 1, duration: 0.7, delay: 0.15, ease: "power3.out", onUpdate: draw });
      // once, when the pile is in view: the top photo leans aside and comes back, to show it can be swiped
      const io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t = gsap.delayedCall(1.3, () => { if (!touched) gsap.to(at, { pos: 0.12, duration: 0.4, ease: "power2.out", yoyo: true, repeat: 1, onUpdate: draw }); });
        offs.push(() => t.kill());
      }, { threshold: 0.7 });
      io.observe(cards[0]);
      offs.push(() => io.disconnect());
    }
    let id = -1, x0 = 0, p0 = 0, lastX = 0, lastT = 0, v = 0;
    deck.addEventListener("pointerdown", (e) => {
      if (!e.isPrimary || !(e.target as Element).closest("[data-card]")) return;
      touched = true; gsap.killTweensOf(at); at.fan = 1;
      id = e.pointerId; x0 = lastX = e.clientX; p0 = at.pos; lastT = e.timeStamp; v = 0;
    }, on);
    deck.addEventListener("pointermove", (e) => {
      if (e.pointerId !== id) return;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 6 && !deck.hasPointerCapture(id)) deck.setPointerCapture(id);
      if (e.timeStamp > lastT) v = v * 0.4 + ((e.clientX - lastX) / (e.timeStamp - lastT)) * 0.6; // px per ms
      lastX = e.clientX; lastT = e.timeStamp;
      at.pos = p0 - Math.max(-1, Math.min(1, dx / cards[0].offsetWidth)); draw();
    }, on);
    const drop = (e: PointerEvent) => {
      if (e.pointerId !== id) return;
      id = -1;
      const flick = e.type === "pointerup" && e.timeStamp - lastT < 90 && Math.abs(v) > 0.35, moved = at.pos - p0;
      go(flick ? (v < 0 ? Math.ceil(at.pos) : Math.floor(at.pos)) : Math.abs(moved) > 0.28 ? Math.round(p0 + Math.sign(moved)) : Math.round(p0));
    };
    deck.addEventListener("pointerup", drop, on);
    deck.addEventListener("pointercancel", drop, on); // the browser took the swipe: the page is scrolling
    deck.addEventListener("lostpointercapture", (e) => { if (e.target === deck) drop(e); }, on); // not the photo handing the finger over to the deck
    deck.addEventListener("dragstart", (e) => e.preventDefault(), on);
    all("[data-deck-go]", deck).forEach((b) => b.addEventListener("click", () => { touched = true; go(goal + Number(b.dataset.deckGo)); }, on));
    offs.push(() => {
      gsap.killTweensOf(at);
      cards.forEach((c, i) => { c.removeAttribute("style"); if (i > 1) c.setAttribute("aria-hidden", "true"); else c.removeAttribute("aria-hidden"); });
      cap.textContent = cards[0].querySelector("img")?.alt ?? ""; no.textContent = `01 / ${pad(n)}`;
    });
  }

  // ---- our company: show more ----
  const more = root.querySelector<HTMLButtonElement>("[data-more]");
  if (more) {
    const box = more.parentElement!, word = more.querySelector("[data-more-text]")!;
    more.addEventListener("click", () => {
      const open = !box.hasAttribute("data-open-more"), from = box.offsetHeight;
      box.toggleAttribute("data-open-more", open);
      more.setAttribute("aria-expanded", String(open));
      word.textContent = open ? "Show less" : "Show more";
      if (!open && box.getBoundingClientRect().top < 0) box.scrollIntoView({ block: "start" }); // closed from far down: back to its heading
      if (!smooth) return;
      const to = box.offsetHeight;
      box.animate([{ height: `${from}px`, overflow: "hidden" }, { height: `${to}px`, overflow: "hidden" }], { duration: 380, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
    }, on);
    offs.push(() => { box.removeAttribute("data-open-more"); more.setAttribute("aria-expanded", "false"); word.textContent = "Show more"; });
  }

  // ---- tabs: mark one, and keep it in sight in its row ----
  const mark = (tabs: HTMLElement[], k: number) => tabs.forEach((t, i) => {
    t.toggleAttribute("data-on", i === k); t.setAttribute("aria-selected", String(i === k)); t.tabIndex = i === k ? 0 : -1;
  });
  const wire = (tabs: HTMLElement[], pick: (k: number) => void) => tabs.forEach((t, i) => {
    t.addEventListener("click", () => pick(i), on);
    t.addEventListener("keydown", (e) => {
      const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      const k = (i + step + tabs.length) % tabs.length;
      pick(k); tabs[k].focus({ preventScroll: true });
    }, on);
  });

  all("[data-tabs]").forEach((box) => {
    const tabs = all("[data-tab]", box), panels = all("[data-panel]", box), ink = box.querySelector<HTMLElement>("[data-ink]");
    if (ink) {
      // mission, vision, commitment: a sideways rail; the rail decides, the tabs follow
      const rail = panels[0].parentElement!;
      let k = 0;
      const read = () => {
        const p = rail.scrollLeft / rail.clientWidth;
        ink.style.transform = `translateX(${p * 100}%)`;
        if (Math.round(p) !== k) mark(tabs, (k = Math.round(p)));
      };
      rail.addEventListener("scroll", read, { passive: true, ...on });
      addEventListener("resize", read, on);
      read();
      wire(tabs, (i) => rail.scrollTo({ left: i * rail.clientWidth, behavior: smooth ? "smooth" : "auto" }));
      offs.push(() => { ink.removeAttribute("style"); rail.scrollLeft = 0; });
    } else {
      let k = 0;
      wire(tabs, (i) => {
        if (i === k) return;
        k = i; mark(tabs, k);
        panels.forEach((p, j) => p.toggleAttribute("data-on", j === k));
        const row = tabs[k].parentElement!;
        row.scrollTo({ left: tabs[k].offsetLeft - row.offsetLeft - 60, behavior: smooth ? "smooth" : "auto" });
        const pic = panels[k].querySelector("[data-wipe]");
        if (smooth) pic?.animate([{ transform: "scale(1.1)" }, { transform: "none" }], { duration: 700, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
        all("[data-row]", panels[k]).forEach((r, j) => rise(r, j * 30, 14));
      });
    }
    offs.push(() => { mark(tabs, 0); panels.forEach((p, i) => p.toggleAttribute("data-on", i === 0)); });
  });

  // ---- values: photo bands ----
  const folds = all("[data-fold]");
  const setFold = (li: HTMLElement, open: boolean) => { li.toggleAttribute("data-fold-on", open); li.querySelector("[data-fold-btn]")?.setAttribute("aria-expanded", String(open)); };
  const size = new ResizeObserver((es) => es.forEach((e) => e.target.closest<HTMLElement>("[data-fold]")!.style.setProperty("--line", `${(e.target as HTMLElement).offsetHeight}px`)));
  folds.forEach((li) => {
    const text = li.querySelector("p");
    if (text) size.observe(text);
    li.querySelector("[data-fold-btn]")?.addEventListener("click", () => {
      const open = !li.hasAttribute("data-fold-on");
      folds.forEach((x) => setFold(x, x === li && open));
    }, on);
  });
  offs.push(() => { size.disconnect(); folds.forEach((x, i) => { setFold(x, i === 0); x.style.removeProperty("--line"); }); });

  // ---- photos: fetched two screens ahead, hidden team groups included, so a fast swipe or a tap finds no empty frame ----
  const near = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    near.unobserve(e.target);
    all("img[loading=lazy]", e.target).forEach((m) => { (m as HTMLImageElement).loading = "eager"; });
  }), { rootMargin: "1800px 0px" });
  all("section, nav").forEach((x) => near.observe(x));
  offs.push(() => near.disconnect());

  // ---- entrances: once, as the element comes in from below ----
  if (smooth) {
    const io = new IntersectionObserver((es) => {
      let k = 0;
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        if (e.boundingClientRect.top < innerHeight * 0.6) return; // was already in view, or jumped to
        if (e.target.matches("[data-reveal]")) e.target.querySelector("img")?.animate([{ transform: "scale(1.12)" }, { transform: "none" }], { duration: 1000, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
        else rise(e.target, Math.min(k++, 4) * 50);
      });
    });
    all("[data-rise]:not([role=tab]), [data-reveal]").forEach((el) => io.observe(el));
    offs.push(() => io.disconnect());
  }

  return () => { off.abort(); offs.forEach((f) => f()); delete root.dataset.ready; };
}
