"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/content/m/company";
import { Icon } from "./Icon";
import s from "./SiteHeader.module.css";

// Adler's bar: logo left, links right with an underline on the current page, pill "Find us" button.
export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [onHero, setOnHero] = useState(true); // Home: the bar is clear over the dark film until the film has passed
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 8);
      setOnHero(window.scrollY < window.innerHeight * 0.75);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const clear = path === "/" && onHero && !open;
  const current = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <header className={`${s.bar} ${scrolled && !clear ? s.scrolled : ""} ${clear ? s.clear : ""}`}>
      <div className={`wrap ${s.inner}`}>
        <Link href="/" className={s.logo} aria-label="Marriotz, home">
          <Image src={clear ? "/logo-light.webp" : "/logo.png"} alt="Marriotz Electromech & Engineering Projects" width={434} height={149} priority />
        </Link>
        <nav aria-label="Main" className={`${s.nav} ${open ? s.open : ""}`} id="site-menu">
          <ul>
            {NAV.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={current(l.href) ? s.current : undefined} aria-current={current(l.href) ? "page" : undefined}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact" className={s.find}>Find us</Link>
        </nav>
        <button className={s.burger} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
          <Icon name={open ? "close" : "menu"} size={24} />
          <span className="visually-hidden">Menu</span>
        </button>
      </div>
    </header>
  );
}
