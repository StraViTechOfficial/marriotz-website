"use client";
import Image from "next/image";
import Link from "@/components/ui/Link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CONTACT } from "@/content/m/company";
import { Cta } from "@/components/home3/kit";
import { Icon } from "./Icon";
import s from "./SiteHeader.module.css";

type Service = { slug: string; name: string; short: string; src: string; pos: string; alt: string };
type Tone = "clear" | "dark" | "paper" | "white";

/** The ground at the top of each page, so the bar is right in the first HTML, before any script. */
const firstTone = (path: string): Tone =>
  path === "/" ? "clear" : path === "/services" || path === "/gallery" || path === "/clients" ? "dark" : /^\/(contact$|projects\/.)/.test(path) ? "white" : "paper";

/*
  The bar (founder, 17 and 19 Dec): condensed capitals, amber quote button, Services panel with photos, full-screen dark
  phone menu. It takes the ground of the section behind it: clear over Home's film, black over black sections, paper on
  paper, white on white. Height stays --nav-h and it stays fixed: page heads and the service stack depend on both.
*/
export function HeaderBar({ ground, nav, quote, services }: { ground?: Tone; nav: { label: string; href: string }[]; quote: string; services: Service[] }) {
  const path = usePathname();
  const [live, setLive] = useState<{ path: string; tone: Tone; moved: boolean }>();
  const [menu, setMenu] = useState(false);
  const [panel, setPanel] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const chevron = useRef<HTMLButtonElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const wait = useRef(0);
  const left = useRef(0); // when the pointer's leaving last shut the panel
  const byHover = useRef(false); // how the panel was opened: a click on the chevron must not shut what the pointer has just opened
  const [warm, setWarm] = useState(false); // the pointer is on the bar: fetch the panel's four photos before it opens
  const now = live?.path === path ? live : { tone: ground ?? firstTone(path), moved: false };
  const tone: Tone = menu ? "dark" : panel && now.tone === "clear" ? "dark" : now.tone;

  useEffect(() => { setMenu(false); setPanel(false); }, [path]);
  useEffect(() => () => clearTimeout(wait.current), []);

  // The open panel shuts on a press anywhere outside the header, and when the page is scrolled on under it
  useEffect(() => {
    if (!panel) return;
    const y = scrollY;
    const shut = () => { clearTimeout(wait.current); left.current = 0; setPanel(false); };
    const out = (e: PointerEvent) => { if (!bar.current?.contains(e.target as Node)) shut(); };
    const moved = () => { if (Math.abs(scrollY - y) > 120) shut(); };
    addEventListener("pointerdown", out);
    addEventListener("scroll", moved, { passive: true });
    return () => { removeEventListener("pointerdown", out); removeEventListener("scroll", moved); };
  }, [panel]);

  // Which section is behind the bar? The innermost full-width one with a ground of its own.
  useEffect(() => {
    let raf = 0;
    const grounds = () => [...document.querySelectorAll<HTMLElement>(".site > main section, .site > main header, .site > main > *, .site > footer")]
      .flatMap((el) => {
        const m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g)?.map(Number);
        if (!m || m[3] === 0 || el.offsetWidth < innerWidth * 0.9) return [];
        const light = (m[0] * 0.3 + m[1] * 0.59 + m[2] * 0.11) / 255;
        return [{ el, tone: (light < 0.35 ? "dark" : light > 0.985 ? "white" : "paper") as Tone }];
      });
    let list = grounds();
    const read = () => {
      raf = 0;
      const y = (bar.current?.offsetHeight ?? 72) + 1, moved = scrollY > 8;
      let t: Tone | undefined;
      for (const g of list) { const r = g.el.getBoundingClientRect(); if (r.top <= y && r.bottom > y) t = g.tone; }
      t ??= "white";
      if (path === "/" && scrollY < 24) t = "clear";
      setLive((o) => (o?.path === path && o.tone === t && o.moved === moved ? o : { path, tone: t, moved }));
    };
    const ask = () => { raf ||= requestAnimationFrame(read); };
    const again = () => { list = grounds(); ask(); };
    read();
    const late = setTimeout(again, 600); // parts that arrive after the first paint
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", again);
    return () => { clearTimeout(late); cancelAnimationFrame(raf); removeEventListener("scroll", ask); removeEventListener("resize", again); };
  }, [path]);

  // Escape closes; the open phone menu holds the page still and keeps the keyboard inside the header
  useEffect(() => {
    if (!menu && !panel) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (menu) burger.current?.focus(); else if (bar.current?.contains(document.activeElement)) chevron.current?.focus();
      setMenu(false); setPanel(false);
    };
    addEventListener("keydown", key);
    if (!menu) return () => removeEventListener("keydown", key);
    const rest = [...document.querySelectorAll<HTMLElement>(".site > main, .site > footer")];
    rest.forEach((x) => { x.inert = true; });
    document.documentElement.style.overflow = "hidden";
    const wide = matchMedia("(min-width: 1101px)"), shut = () => wide.matches && setMenu(false);
    wide.addEventListener("change", shut);
    return () => {
      removeEventListener("keydown", key); wide.removeEventListener("change", shut);
      rest.forEach((x) => { x.inert = false; }); document.documentElement.style.overflow = "";
    };
  }, [menu, panel]);

  // Opens when the pointer rests on Services, not when it only crosses it on the way to another link; stays while the
  // pointer travels from the link down to the panel.
  const hover = (on: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(wait.current);
    wait.current = window.setTimeout(() => { if (on) byHover.current = true; else left.current = performance.now(); setPanel(on); }, on ? 130 : 220);
  };
  // The panel itself never opens the panel. While it is closing it is still under the pointer for a moment, and the
  // browser reports that as the pointer entering it: after a scroll or a press outside, that would open it again.
  // It only keeps itself open, or comes back if the pointer was on its way here when the wait ran out.
  const stay = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    if (panel) clearTimeout(wait.current);
    else if (performance.now() - left.current < 350) { clearTimeout(wait.current); byHover.current = true; setPanel(true); }
  };
  const press = () => {
    clearTimeout(wait.current);
    if (panel && byHover.current) { byHover.current = false; return; } // opened by the pointer a moment ago: the click keeps it
    byHover.current = false;
    setPanel(!panel);
  };
  const go = (e: React.MouseEvent<HTMLElement>) => {
    if (!(e.target as HTMLElement).closest("a[href]")) return;
    clearTimeout(wait.current); left.current = 0; setPanel(false); setMenu(false);
    if (e.detail) (e.target as HTMLElement).closest("a")?.blur(); // a mouse click leaves no focus box behind; the keyboard keeps its own
  };
  const current = (href: string) => !!href && (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));

  return (
    <header ref={bar} className={s.bar} data-tone={tone} data-moved={now.moved || panel || menu || undefined} data-menu={menu || undefined}
      onPointerEnter={warm ? undefined : () => setWarm(true)} onFocus={warm ? undefined : () => setWarm(true)}
      onBlur={(e) => { if (panel && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setPanel(false); }}>
      <div className={`wrap ${s.inner}`}>
        <Link href="/" className={s.logo} aria-label="Marriotz, home" onClick={go}>
          <Image src="/logo-bar-ink.webp" alt="Marriotz Electromech & Engineering Projects logo" width={105} height={45} priority className={s.onLight} />
          <Image src="/logo-bar-white.webp" alt="" width={105} height={45} priority className={s.onDark} />
        </Link>

        <nav aria-label="Main" className={s.nav}>
          <ul>
            {nav.map((l) => {
              const on = current(l.href);
              const link = <Link href={l.href} onClick={go} aria-current={on ? (path === l.href ? "page" : "true") : undefined}>{l.label}</Link>;
              return l.href === "/services" ? (
                <li key={l.label} className={s.has} data-open={panel || undefined} onPointerEnter={hover(true)} onPointerLeave={hover(false)}>
                  {link}
                  <button ref={chevron} type="button" aria-expanded={panel} aria-controls="services-panel" aria-label="Show the four services" onClick={press}>
                    <Icon name="chevron" size={16} />
                  </button>
                </li>
              ) : <li key={l.label}>{link}</li>;
            })}
          </ul>
        </nav>

        <div className={s.act}>
          <a className={s.phone} href={CONTACT.phones[0].href}><Icon name="phone" size={17} />{CONTACT.phones[0].text}</a>
          <Cta href={quote}>Get a quote</Cta>
        </div>
        <button ref={burger} type="button" className={s.burger} aria-expanded={menu} aria-controls="site-menu" onClick={() => setMenu(!menu)}>
          <i aria-hidden="true" /><i aria-hidden="true" /><span className="visually-hidden">{menu ? "Close menu" : "Open menu"}</span>
        </button>
      </div>

      <div id="services-panel" className={s.panel} data-open={panel || undefined} onPointerEnter={stay} onPointerLeave={hover(false)}>
        <ul className="wrap">
          {services.map((x) => (
            <li key={x.slug}>
              <Link href={`/services/${x.slug}`} onClick={go} aria-current={current(`/services/${x.slug}`) ? "page" : undefined}>
                <span className={s.shot}><Image src={x.src} alt={x.alt} fill sizes="300px" loading={warm ? "eager" : "lazy"} style={{ objectPosition: x.pos }} /></span>
                <b>{x.name}</b><span>{x.short}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div id="site-menu" className={s.menu} data-open={menu || undefined}>
        <nav aria-label="Phone menu">
          <ul>
            {nav.map((l) => (
              <li key={l.label}>
                <Link href={l.href} onClick={go} aria-current={current(l.href) ? "true" : undefined}>{l.label}</Link>
                {l.href === "/services" ? <ul>{services.map((x) => <li key={x.slug}><Link href={`/services/${x.slug}`} onClick={go} aria-current={current(`/services/${x.slug}`) ? "page" : undefined}>{x.name}</Link></li>)}</ul> : null}
              </li>
            ))}
          </ul>
        </nav>
        <div className={s.reach} onClick={go}>
          <Cta href={quote}>Get a quote</Cta>
          <a href={CONTACT.phones[0].href}><Icon name="phone" size={18} />{CONTACT.phones[0].text}</a>
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener">WhatsApp us</a>
        </div>
      </div>
    </header>
  );
}
