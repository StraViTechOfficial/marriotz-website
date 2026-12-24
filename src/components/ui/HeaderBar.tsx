"use client";
import Image from "next/image";
import Link from "@/components/ui/Link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CONTACT } from "@/content/m/company";
import { Cta } from "@/components/home3/kit";
import { Icon } from "./Icon";
import s from "./SiteHeader.module.css";

type Service = { slug: string; name: string; short: string; src: string; pos: string };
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
  const now = live?.path === path ? live : { tone: ground ?? firstTone(path), moved: false };
  const tone: Tone = menu ? "dark" : panel && now.tone === "clear" ? "dark" : now.tone;

  useEffect(() => { setMenu(false); setPanel(false); }, [path]);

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

  const hover = (on: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(wait.current);
    wait.current = window.setTimeout(() => setPanel(on), on ? 90 : 180);
  };
  const go = (e: React.MouseEvent<HTMLElement>) => {
    if (!(e.target as HTMLElement).closest("a[href]")) return;
    clearTimeout(wait.current); setPanel(false); setMenu(false);
    if (e.detail) (e.target as HTMLElement).closest("a")?.blur(); // a mouse click leaves no focus box behind; the keyboard keeps its own
  };
  const current = (href: string) => !!href && (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));

  return (
    <header ref={bar} className={s.bar} data-tone={tone} data-moved={now.moved || panel || menu || undefined} data-menu={menu || undefined}
      onBlur={(e) => { if (panel && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setPanel(false); }}>
      <div className={`wrap ${s.inner}`}>
        <Link href="/" className={s.logo} aria-label="Marriotz, home" onClick={go}>
          <Image src="/logo-bar-ink.webp" alt="" width={434} height={186} priority className={s.onLight} />
          <Image src="/logo-bar-white.webp" alt="" width={434} height={186} priority className={s.onDark} />
        </Link>

        <nav aria-label="Main" className={s.nav}>
          <ul>
            {nav.map((l) => {
              const on = current(l.href);
              const link = <Link href={l.href} onClick={go} aria-current={on ? (path === l.href ? "page" : "true") : undefined}>{l.label}</Link>;
              return l.href === "/services" ? (
                <li key={l.label} className={s.has} data-open={panel || undefined} onPointerEnter={hover(true)} onPointerLeave={hover(false)}>
                  {link}
                  <button ref={chevron} type="button" aria-expanded={panel} aria-controls="services-panel" aria-label="Show the four services" onClick={() => { clearTimeout(wait.current); setPanel(!panel); }}>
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

      <div id="services-panel" className={s.panel} data-open={panel || undefined} onPointerEnter={hover(true)} onPointerLeave={hover(false)}>
        <ul className="wrap">
          {services.map((x) => (
            <li key={x.slug}>
              <Link href={`/services/${x.slug}`} onClick={go} aria-current={current(`/services/${x.slug}`) ? "page" : undefined}>
                <span className={s.shot}><Image src={x.src} alt="" fill sizes="300px" style={{ objectPosition: x.pos }} /></span>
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
