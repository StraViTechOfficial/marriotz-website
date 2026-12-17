import localFont from "next/font/local";
import s from "./specimen.module.css";

// Internal page: type and colour in use, beside one alternative. Not linked from the site.
const archivo = localFont({ src: "./archivo.woff2", weight: "100 900", preload: false, declarations: [{ prop: "font-stretch", value: "62% 125%" }] });

const COLOURS = [
  ["Enamel", "--enamel"], ["Enamel light", "--enamel-light"], ["Enamel deep", "--enamel-deep"], ["Ink", "--ink"], ["MEEP amber", "--amber"],
  ["Dead", "--dead"], ["R", "--phase-r"], ["Y", "--phase-y"], ["B", "--phase-b"],
];

function Sample({ name, family }: { name: string; family?: string }) {
  return (
    <section className={s.sample} style={family ? ({ "--display": family } as React.CSSProperties) : undefined}>
      <p>{name}</p>
      <h2>From the 132 kV line to the last socket</h2>
      <p className={s.reading}>22/0.433 kV</p>
      <h3>Two substations for Khed Economic Infrastructure</h3>
      <p>The first has one incoming and six outgoing feeders and two 5 MVA transformers. The second has one 10 MVA transformer.</p>
      <table>
        <thead><tr><th>Project</th><th>Voltage</th><th>Capacity</th></tr></thead>
        <tbody>
          <tr><td>Iljin Global India</td><td>22 to 132 kV</td><td>16 MVA</td></tr>
          <tr><td>DC&amp;T Global</td><td>11 kV</td><td>2,000 kVA</td></tr>
        </tbody>
      </table>
    </section>
  );
}

export default function Specimen() {
  return (
    <main className={s.page}>
      <div className={s.pair}>
        <Sample name="Chosen: Anek Latin with Hind" />
        <Sample name="Alternative: Archivo with Hind" family={archivo.style.fontFamily} />
      </div>
      <ul className={s.colours}>
        {COLOURS.map(([name, token]) => (
          <li key={token}><span style={{ background: `var(${token})` }} />{name}</li>
        ))}
      </ul>
    </main>
  );
}
