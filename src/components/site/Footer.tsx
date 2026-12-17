import Link from "next/link";
import s from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={s.footer}>
      <p>Marriotz Electromech &amp; Engineering Projects<br />Turnkey electrical contractor, Pune</p>
      <nav aria-label="Footer">
        <Link href="/services" prefetch={false}>Services</Link>
        <Link href="/projects" prefetch={false}>Projects</Link>
        <Link href="/about" prefetch={false}>About</Link>
        <Link href="/contact" prefetch={false}>Contact</Link>
        <Link href="/privacy" prefetch={false}>Privacy</Link>
      </nav>
    </footer>
  );
}
