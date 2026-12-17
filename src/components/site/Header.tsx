import Image from "next/image";
import Link from "next/link";
import s from "./Header.module.css";

const LINKS = [
  ["Services", "/services"],
  ["Projects", "/projects"],
  ["Approvals", "/services/approvals"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export function Header() {
  const links = LINKS.map(([name, href]) => (
    <li key={href}>
      <Link href={href} prefetch={false}>{name}</Link>
    </li>
  ));
  return (
    <header className={s.bar}>
      <Link href="/" className={s.logo}>
        <Image src="/logo.png" alt="MEEP, Marriotz Electromech & Engineering Projects, home" width={434} height={149} unoptimized priority />
      </Link>
      <nav aria-label="Main" className={s.wide}>
        <ul>{links}</ul>
      </nav>
      <a className={s.phone} href="tel:+918928771438" aria-label="Call +91 89287 71438"><span>+91 89287 71438</span><span>Call</span></a>
      <details className={s.small}>
        <summary>Menu</summary>
        <nav aria-label="Main">
          <ul>{links}</ul>
        </nav>
      </details>
    </header>
  );
}
