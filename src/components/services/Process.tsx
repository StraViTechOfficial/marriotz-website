import { Icon } from "@/components/ui/Icon";
import s from "./Process.module.css";

// Adler's "8-step execution process", rewritten for how Marriotz works (liaisoning, inspection, charging).
// SEED: marriotz.com has no process list; the steps are drawn from its service names. See docs/seeded/.
const STEPS = [
  { icon: "search", title: "Site Survey & Load Study", text: "Site visit, connected-load assessment and a check of the supply voltage and capacity the site needs." },
  { icon: "layers", title: "Design & Drawings", text: "Single line diagram, equipment sizing, cable schedules and layout drawings for HT and LT systems." },
  { icon: "clipboard", title: "Load Sanction & Plan Approval", text: "Applications and follow-up with MSEDCL, MSETCL, MIDC and PWD for load sanction and plan approval." },
  { icon: "cart", title: "BOQ & Procurement", text: "Bill of quantities, then supply of transformers, panels, cables, line material and earthing." },
  { icon: "wrench", title: "Erection & Installation", text: "Substation, line, panel, bus duct, cabling, earthing and lighting work on site by our own teams." },
  { icon: "shield", title: "Testing", text: "Pre-commissioning tests on transformers, panels, cables, earthing and protection relays." },
  { icon: "bolt", title: "Inspection & Charging", text: "Electrical inspection by the authority, charging permission, then energisation of the system." },
  { icon: "check", title: "Handover", text: "Test reports, drawings and statutory documents handed over with the working installation." },
];

const LOCAL: Record<string, React.ReactNode> = {
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  cart: <><circle cx="9" cy="20" r="1.3" /><circle cx="18" cy="20" r="1.3" /><path d="M2.5 3h3l2.6 12.4a1.5 1.5 0 0 0 1.5 1.1h8.6a1.5 1.5 0 0 0 1.5-1.1L21.5 7H6.4" /></>,
  wrench: <path d="M14.7 6.3a4 4 0 0 0 5 5L21 13a6 6 0 0 1-7.6 1.6l-6.2 6.2a2.1 2.1 0 0 1-3-3l6.2-6.2A6 6 0 0 1 12 4l1.7 1.3-1.4 2.7 1.4 1.4 2.7-1.4" />,
};

function StepIcon({ name }: { name: string }) {
  if (!LOCAL[name]) return <Icon name={name} size={20} />;
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{LOCAL[name]}</svg>
  );
}

/** Adler's dark methodology band: eyebrow, large heading, 4 × 2 step cards. */
export function Process() {
  return (
    <section className={s.band}>
      <div className="wrap">
        <div className={s.head}>
          <span className={s.eyebrow}>Methodology</span>
          <h2 className={s.title}>Our 8-Step Project <span>Execution Process</span></h2>
          <p className={s.lead}>From the first site survey to charging and handover, every job follows the same eight steps, with approvals run alongside the site work.</p>
        </div>
        <ol className={s.grid}>
          {STEPS.map((st, i) => (
            <li key={st.title} className={s.card}>
              <div className={s.top}>
                <span className={s.icon}><StepIcon name={st.icon} /></span>
                <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className={s.cardTitle}>{st.title}</h3>
              <p className={s.text}>{st.text}</p>
              {i < STEPS.length - 1 && <span className={s.next} aria-hidden="true">↓ step {i + 2}</span>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
