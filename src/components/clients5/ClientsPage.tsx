import Image from "next/image";
import { SHIMMER } from "@/lib/shimmer";
import { photoAlt } from "@/lib/seo/alt";
import Link from "@/components/ui/Link";
import { Contact } from "@/components/home3/Contact";
import { CLIENTS_HEAD, LOGOS, ROW_LOGOS } from "@/content/m/clients-list";
import { TESTIMONIALS } from "@/content/m/testimonials";
import { photos } from "@/content/photos";
import { ClientList } from "./ClientList";
import { LogoRows } from "./LogoRows";
import { CONTRACTORS, SECTOR_ROWS } from "./list";
import { ClientsScroll } from "./ClientsScroll";
import s from "./ClientsPage.module.css";

// /clients (24 Dec 2026). Site photo with the title and moving rows of logos on the first screen; eight major clients pass a
// heading that stays; every client by sector, lighting up as the list goes by; what clients say; contact.
// Facts are from projects.ts. The photos are the client's own, 500 px, so no card is wider than about 420 px on a laptop.
// `now`: a job under way, tagged so. Keep an even number of cards, so the last row is full.
const MAJOR: { logo: string; name: string; facts: string[]; work: string; place: string; photo: string; href: string; now?: boolean }[] = [
  { logo: "khed-city", name: "Khed SEZ", facts: ["33/11 kV", "20 MVA"], work: "Two substations and a 33 kV overhead line", place: "Rajgurunagar, Pune", photo: "/projects/Khed-3.jpg", href: "/projects/khed-sez" },
  { logo: "efc", name: "EFC, MD India Network", facts: ["Office electrification"], work: "Distribution, lighting, power points, wiring, switchgear and earthing", place: "Ahura, Mundhwa, Pune", photo: "/photos/efc/office-floor.jpg", href: "/projects/md-india-mundhwa", now: true },
  { logo: "iljin-india", name: "Iljin Global India", facts: ["132 kV", "16 MVA"], work: "Supply upgraded from 22 kV", place: "Kesurdi MIDC, Satara", photo: "/projects/Iljin-3.jpg", href: "/projects/iljin-kesurdi" },
  { logo: "tata-communications", name: "Tata Communications", facts: ["22 & 11 kV", "2.5 + 2 MVA"], work: "External and internal electrification", place: "Pune", photo: "/projects/tata-2.jpg", href: "/projects/tata-communications" },
  { logo: "nipro", name: "Nipro India", facts: ["132 kV"], work: "Transmission line and substation bay", place: "Shirwal, Satara", photo: "/projects/Nipro-2.jpg", href: "/projects/nipro-shirwal" },
  { logo: "mahavitaran", name: "MSEDCL (Mahavitaran)", facts: ["33 kV", "8 projects"], work: "Lines, substations and cabling", place: "Pune, Palghar, Thane and Ratnagiri", photo: "/projects/MSEDCL-Rastapeth-1.jpg", href: "/projects?sector=Utility" },
  { logo: "capgemini", name: "Capgemini India", facts: ["HT & LT"], work: "Cabling, panels and lighting", place: "Hinjewadi, Pune", photo: "/projects/Cap-1.jpg", href: "/projects/capgemini-hinjewadi" },
  { logo: "dct-global", name: "DC&T Global", facts: ["11 kV", "2000 kVA"], work: "Power supply and electrical work for a data centre", place: "Maharashtra", photo: "/projects/dc-2.jpg", href: "/projects/dct-global", now: true },
];
const QUOTES = ["Zurich Infra Structures Pvt. Ltd.", "Ajutech Pvt. Ltd.", "Bramha Multicon Pvt. Ltd.", "Stani Enterprises", "Sai Electricals", "YM Motors Pvt. Ltd."].map((n) => TESTIMONIALS.find((t) => t.client === n)!);
const DCT = { name: "DC&T Global", file: "dct-global", width: 144, height: 44 }; // in the rows of logos its parent, Belding, stands for it
const logo = (file: string) => LOGOS.find((l) => l.file === file) ?? DCT;

export function ClientsPage() {
  return (
    <>
      <section className={s.head} aria-labelledby="clients-title">
        <div className={s.photo}>
          <Image src={photos.switchyard.src} alt={photos.switchyard.alt} fill priority fetchPriority="high" sizes="100vw" />
        </div>
        <div className={`wrap ${s.words}`}>
          <h1 id="clients-title">{CLIENTS_HEAD.title}</h1>
          <p>{CLIENTS_HEAD.lead}</p>
        </div>
      </section>

      <LogoRows logos={ROW_LOGOS} />

      <section className={s.major} aria-labelledby="major-title">
        <div className={`wrap ${s.split}`} data-major>
          <div className={s.side}>
            <h2 id="major-title">Work for our major clients</h2>
            <p>Eight of the companies we work for, from load sanction and approvals to testing and commissioning.</p>
            <a className={s.jump} href="#all-clients">See clients by sector</a>
          </div>
          <ul className={s.cards}>
            {MAJOR.map((c) => {
              const l = logo(c.logo);
              return (
                <li key={c.logo} data-card>
                  <Link href={c.href} prefetch={false}>
                    <span className={s.shot}>
                      <span className={s.shade} data-shade><span className={s.lift} data-lift>
                        <Image data-drift="" src={c.photo} alt={photoAlt(c.name, c.photo)} fill placeholder={SHIMMER} sizes="(max-width: 599px) 100vw, (max-width: 899px) 50vw, 420px" />
                      </span></span>
                      {c.now ? <span className={s.now}>Ongoing</span> : null}
                      <span className={s.mark}><Image src={`/clients/${l.file}.webp`} alt={`${l.name} logo`} width={l.width} height={l.height} /></span>
                    </span>
                    <b>{c.name}</b>
                    <span className={s.facts}>{c.facts.map((f) => <span key={f}>{f}</span>)}</span>
                    <span className={s.work}>{c.work}</span>
                    <span className={s.place}>{c.place}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <ClientsScroll />
      </section>

      <section className={s.all} id="all-clients" aria-labelledby="all-title">
        <div className="wrap">
          <ClientList groups={SECTOR_ROWS}><h2 id="all-title">Our clients by sector</h2></ClientList>
          <div className={s.through}>
            <h3>Main contractors we have worked with</h3>
            <ul>
              {CONTRACTORS.map((c) => <li key={c.name}><Link href={c.href} prefetch={false}><b>{c.name}</b><span>{c.job}</span></Link></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className={s.said} aria-labelledby="said-title">
        <div className="wrap">
          <h2 id="said-title">What clients say about the work</h2>
          <ul>
            {QUOTES.map((q) => (
              <li key={q.client}>
                <blockquote><p>&ldquo;{q.quote}&rdquo;</p></blockquote>
                <div><b>{q.client}</b><span>{q.work}, {q.place.replace(", India", "")}</span>{q.project ? <Link href={`/projects/${q.project}`} prefetch={false}>See the project</Link> : null}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Contact />
    </>
  );
}
