import Link from "next/link";
import s from "./Approvals.module.css";

// Order and authorities from research/03 sections 2.2 and 2.6. No times or fees are promised.
const ROWS = [
  ["Load sanction", "Prepare the application and attend the site inspection", "MSEDCL sanctions the load. At 132 kV, MSETCL also studies the grid connection", "Load list, ownership or lease papers"],
  ["Plan approval", "Draw the single-line diagram, layout and earthing plan", "The Electrical Inspector approves the drawings", "Signature on the application"],
  ["Construction", "Build, test and record the results", "MSEDCL or MSETCL supervises work on its side", "Access to the site and cable route"],
  ["Charging permission", "Submit the test reports and stand through the inspection", "The Electrical Inspector inspects, then permits switch-on", "Someone present on the day"],
  ["Supply", "Energise the equipment in order", "MSEDCL fits the meter and releases supply", "Load, ready to run"],
];

export function Approvals() {
  return (
    <section className={s.approvals}>
      <div className={s.head}>
        <h2>Nothing is switched on until the paperwork is</h2>
        <p>
          A finished substation stays dead until the inspector gives charging permission, the written leave to energise it.
          We prepare and follow each file. <Link href="/services/approvals" prefetch={false}>How approvals work</Link>
        </p>
      </div>
      <table>
        <thead>
          <tr><th scope="col">Stage</th><th scope="col">Marriotz</th><th scope="col">The authority</th><th scope="col">You</th></tr>
        </thead>
        <tbody>
          {ROWS.map(([stage, us, them, you]) => (
            <tr key={stage}>
              <th scope="row">{stage}</th>
              <td data-who="Marriotz">{us}</td>
              <td data-who="The authority">{them}</td>
              <td data-who="You">{you}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
