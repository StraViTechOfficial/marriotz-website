import Image from "next/image";
import Link from "next/link";
import { photos } from "@/content/photos";
import s from "./Firm.module.css";

const CLIENTS = ["Tata Communications", "Sharayu Toyota", "Tech Mahindra", "Iljin India", "Nipro", "Capgemini", "BVG", "Khed City", "Mahavitaran (MSEDCL)", "Accurate", "Ahura", "Flipspaces", "Jyoti Structures", "Madhu Electricals & Engineering", "Marvel Realtors", "Orbittal", "Prakash Electrical"];
const PEOPLE = [
  ["Md. Mustafa", "Founder and managing director", "16+ years"],
  ["Md. Shahid Jamal", "Project manager", "6+ years"],
  ["Thomas Fernandes", "Design and estimation", "20+ years"],
  ["Mahesh Warkade", "Supervision, HT, LT and substations", "14 years"],
];

export function Firm() {
  return (
    <section className={s.firm}>
      <div className={s.top}>
        <div className={s.photos}>
          <Image src={photos.unloading.src} alt={photos.unloading.alt} width={500} height={500} sizes="(max-width: 900px) 60vw, 30vw" />
          <Image src={photos.menOnTransformer.src} alt={photos.menOnTransformer.alt} width={484} height={378} sizes="(max-width: 900px) 40vw, 22vw" />
        </div>
        <div className={s.words}>
          <h2>Sixty people, from the drawing office to the site</h2>
          <p>
            Engineers, supervisors, fitters and electricians, 60+ in all, working from Rahatni in Pune. Between them: 15+
            years in electrical work and 46+ completed projects.
          </p>
          <ul>
            {PEOPLE.map(([name, role, years]) => (
              <li key={name}><strong>{name}</strong><span>{role}</span><span>{years}</span></li>
            ))}
          </ul>
          <Link href="/about" prefetch={false}>Meet the rest of the team</Link>
        </div>
      </div>
      <h3>Work done for, and alongside</h3>
      <ul className={s.logos}>
        {CLIENTS.map((name, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <li key={name}><img src={`/clients/${i + 1}.png`} alt={name} loading="lazy" /></li>
        ))}
      </ul>
    </section>
  );
}
