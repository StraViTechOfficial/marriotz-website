import s from "./Ticker.module.css";

// Adler home, the band under the hero: two rows moving in opposite directions, facts on top, services below.
const FACTS = [
  "Turnkey Electrical Contractor",
  "15+ Years of Experience",
  "46+ Projects Completed",
  "45+ Happy Customers",
  "EHV Lines up to 220 kV",
  "HT VCB Panels up to 33 kV",
  "MSEDCL · MSETCL · MIDC · PWD Approvals",
  "Bus Duct up to 6300 A",
  "Pune · Maharashtra",
];
const SERVICES = [
  "132/22 kV LILO Lines & Substations",
  "33/11 kV Substations",
  "Power & Distribution Transformers",
  "HT VCB, PCC & MCC Panels",
  "Bus Duct & Cable Trays",
  "Ring Main Units & Metering Kiosks",
  "HT Cable Excavation & Laying",
  "Earthing & Lightning Protection",
  "Rooftop Commercial Solar",
  "PLC & SCADA Panels",
];

function Row({ items, mark, cls }: { items: string[]; mark: string; cls: string }) {
  // The list is drawn twice so the loop is seamless; the copy is hidden from screen readers.
  return (
    <div className={`${s.row} ${cls}`}>
      {[0, 1].map((copy) => (
        <ul key={copy} className={s.track} aria-hidden={copy === 1 || undefined}>
          {items.map((t) => (
            <li key={t}><span>{t}</span><b aria-hidden="true">{mark}</b></li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export function Ticker() {
  return (
    <div className={s.band}>
      <Row items={FACTS} mark="✦" cls={s.top} />
      <Row items={SERVICES} mark="■" cls={s.bottom} />
    </div>
  );
}
