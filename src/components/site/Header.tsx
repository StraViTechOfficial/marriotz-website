"use client";
import Image from "next/image";
import Link from "@/components/ui/Link";
import { useEffect, useRef, useState, type FocusEvent, type PointerEvent } from "react";
import { EMAIL, LINKS, PHONE, SERVICES } from "@/content/site";
import { photos } from "@/content/photos";
import { Quote, WhatsApp } from "./Actions";
import s from "./Header.module.css";

const WIDE = "(min-width: 961px)";

// JavaScript off: the panel opens on hover or focus, and the phone menu becomes a plain list under the bar.
const NO_SCRIPT = `
#services-item:is(:hover, :focus-within) #services-panel { visibility: visible !important; opacity: 1 !important; transform: translateX(-50%) !important }
@media (max-width: 960px) { #menu { display: block !important; position: static !important; height: auto !important } #menu-button { display: none !important } }`;

export function Header() {
  const [menu, setMenu] = useState(false);
  const [panel, setPanel] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const panelButton = useRef<HTMLButtonElement>(null);
  const hovering = useRef(false);
  const closing = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (!menu) return;
    const page = document.querySelector("main");
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenu(false);
      menuButton.current?.focus();
    };
    const wide = window.matchMedia(WIDE);
    const widened = () => wide.matches && setMenu(false);
    document.documentElement.style.overflow = "hidden";
    page?.setAttribute("inert", "");
    window.addEventListener("keydown", key);
    wide.addEventListener("change", widened);
    return () => {
      document.documentElement.style.overflow = "";
      page?.removeAttribute("inert");
      window.removeEventListener("keydown", key);
      wide.removeEventListener("change", widened);
    };
  }, [menu]);

  useEffect(() => {
    if (!panel) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (panelButton.current?.parentElement?.contains(document.activeElement)) panelButton.current.focus();
      setPanel(false);
    };
    const outside = (e: globalThis.PointerEvent) => !panelButton.current?.parentElement?.contains(e.target as Node) && setPanel(false);
    window.addEventListener("keydown", key);
    window.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("pointerdown", outside);
    };
  }, [panel]);

  // A mouse opens the panel by hovering; a tap or the keyboard opens it by pressing.
  const hover = (inside: boolean) => (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(closing.current);
    hovering.current = inside;
    if (inside) setPanel(true);
    else closing.current = setTimeout(() => setPanel(false), 160);
  };
  const left = (e: FocusEvent) => !hovering.current && !e.currentTarget.contains(e.relatedTarget) && e.relatedTarget && setPanel(false);
  const close = () => { setPanel(false); setMenu(false); };

  const [services, ...rest] = LINKS;
  const link = ([name, href]: (typeof LINKS)[number]) => (
    <li key={href}><Link href={href} prefetch={false} onClick={close}>{name}</Link></li>
  );
  return (
    <>
      <header className={s.header}>
        <Link href="/" className={s.logo} onClick={close}>
          <Image src="/logo-light.webp" alt="MEEP, Marriotz Electromech & Engineering Projects, home" width={343} height={148} unoptimized priority />
        </Link>
        <nav aria-label="Main" className={s.wide}>
          <ul>
            <li id="services-item" onPointerEnter={hover(true)} onPointerLeave={hover(false)} onBlur={left}>
              <button ref={panelButton} type="button" aria-expanded={panel} aria-controls="services-panel" onClick={() => setPanel(hovering.current || !panel)}>
                {services[0]}
                <svg viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m1 1 4 4 4-4" /></svg>
              </button>
              <div id="services-panel" className={s.panel} data-open={panel || undefined}>
                <ul>
                  {SERVICES.map((g) => (
                    <li key={g.href}>
                      <Link href={g.href} prefetch={false} onClick={close}><strong>{g.name}</strong><span>{g.text}</span></Link>
                    </li>
                  ))}
                </ul>
                <Image src={photos.yardControlRoom.src} alt="" width={1000} height={1000} sizes="288px" />
              </div>
            </li>
            {rest.map(link)}
          </ul>
        </nav>
        <div className={s.quote}><Quote /></div>
        <button ref={menuButton} id="menu-button" type="button" className={s.toggle} aria-label="Menu" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>
          <i aria-hidden="true" />
        </button>
      </header>
      <div id="menu" className={s.menu} hidden={!menu}>
        <nav aria-label="Menu"><ul>{LINKS.map(link)}</ul></nav>
        <div className={s.actions}><Quote /><WhatsApp /></div>
        <p>
          <a href={PHONE.href}>{PHONE.text}</a>
          <a href={EMAIL.href}>{EMAIL.text}</a>
        </p>
      </div>
      <noscript><style>{NO_SCRIPT}</style></noscript>
    </>
  );
}
