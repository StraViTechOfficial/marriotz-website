import Image from "next/image";
import Link from "next/link";
import { ABOUT_INTRO, MISSION, PILLARS } from "@/content/m/about";
import { TEAM, type Member } from "@/content/m/team";
import { PROJECTS } from "@/content/m/projects";
import { PageHead } from "@/components/page/PageHead";
import { Contact } from "@/components/home3/Contact";
import s from "./AboutPage.module.css";

// About, redone in the Home v3 manner. Each fact once: who Marriotz is and its figures (head); the mission and the
// four reasons clients give (marriotz.com); the 18 named people by what they do; where to go next.
// Still; hover only.
const GROUPS: { name: string; note: string; people: string[] }[] = [
  { name: "Leadership", note: "Runs the company and its client relationships", people: ["Mr. Md. Mustafa", "Mrs. Arfa Husain"] },
  { name: "Projects and design", note: "Plans, designs, estimates and supervises each job", people: ["Mr. Md. Shahid Jamal", "Mr. Thomas Fernandes", "Mr. Mahesh Warkade", "Mr. Akbar Ali"] },
  { name: "Site engineering", note: "Leads the work on site, day to day", people: ["Mr. Nurul Husain", "Mr. Vishal Tukaram Dhawale", "Mr. Surendar Maravi", "Mr. Rakesh Maravi"] },
  { name: "Fitters and electricians", note: "Erects, wires, terminates and tests", people: ["Mr. Rakesh Warkade", "Mr. Rupesh Warkade", "Mr. Mangal Warkade", "Mr. Jalaluddin", "Mr. Vishwanath Dhurve", "Mr. Md Javed Ahmed", "Mr. Md Anwar Ansari", "Mr. Aashif Ansari"] },
];
const byName = new Map(TEAM.map((m) => [m.name, m]));

function Person({ m, lead }: { m: Member; lead?: boolean }) {
  return (
    <li className={`${s.person} ${lead ? s.lead : ""}`}>
      <b>{m.name.replace(/^(Mr|Mrs)\.\s*/, "")}</b>
      <span>{m.role}</span>
      {m.experience ? <small>{m.experience}</small> : null}
    </li>
  );
}

export function AboutPage() {
  return (
    <>
      <PageHead crumb="About" title="Turnkey electrical contractor, Pune" lead={ABOUT_INTRO.text}
        figures={[{ v: "15+", k: "Years of work" }, { v: `${PROJECTS.length}`, k: "Projects listed" }, { v: "60+", k: "People" }, { v: "220 kV", k: "Highest line voltage" }]}
        photo="/photos/yard-from-above.jpg" photoAlt="A substation yard built by Marriotz, seen from above" />

      <section className={s.why} aria-labelledby="why-title">
        <div className={`wrap ${s.whyGrid}`}>
          <div className={s.mission}>
            <h2 id="why-title" className={s.h2}>Why clients choose Marriotz</h2>
            <p className={s.missionText}><span>Our mission</span>{MISSION}</p>
          </div>
          <ol className={s.reasons}>
            {PILLARS.map((p) => <li key={p.title}><b>{p.title}</b><p>{p.text}</p></li>)}
          </ol>
        </div>
      </section>

      <section className={s.team} aria-labelledby="team-title">
        <div className={`wrap ${s.teamGrid}`}>
          <div className={s.teamSide}>
            <h2 id="team-title" className={s.h2}>The people who run the work</h2>
            <p className={s.teamLead}>{TEAM.length} people named here, and more than 40 field engineers, fitters and electricians on site.</p>
            <div className={s.teamPhoto}><Image src="/img/about/site-crew.jpg" alt="A Marriotz crew on site" fill sizes="(max-width: 900px) 100vw, 35vw" /></div>
          </div>
          <div className={s.groups}>
            {GROUPS.map((g) => (
              <section key={g.name} className={s.group} aria-label={g.name}>
                <div className={s.groupHead}><h3>{g.name}</h3><p>{g.note}</p></div>
                <ul className={`${s.people} ${g.name === "Leadership" ? s.leaders : ""}`}>
                  {g.people.map((n) => byName.get(n)).filter(Boolean).map((m) => <Person key={m!.name} m={m!} lead={g.name === "Leadership"} />)}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      <nav className={s.next} aria-label="More about Marriotz">
        <div className={`wrap ${s.nextGrid}`}>
          <Link href="/quality-safety" className={s.tile}>
            <span className={s.tilePhoto}><Image src="/img/about/worker-ppe.jpg" alt="" fill sizes="(max-width: 700px) 100vw, 40vw" /></span>
            <span className={s.tileText}><small>Next</small><b>Quality and safety</b><span>How work is checked, tested and done safely on site</span></span>
            <span className={s.tileGo} aria-hidden="true">→</span>
          </Link>
          <Link href="/#project-map" className={s.tile}>
            <span className={s.tilePhoto}><Image src="/photos/switchyard.jpg" alt="" fill sizes="(max-width: 700px) 100vw, 40vw" /></span>
            <span className={s.tileText}><small>See the work</small><b>{PROJECTS.length} projects on the map</b><span>By district, sector and kind of work</span></span>
            <span className={s.tileGo} aria-hidden="true">→</span>
          </Link>
        </div>
      </nav>
      <Contact />
    </>
  );
}
