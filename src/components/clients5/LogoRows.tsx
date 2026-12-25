import Image from "next/image";
import Link from "@/components/ui/Link";
import s from "./ClientsPage.module.css";

export type RowLogo = { name: string; file: string; width: number; height: number; href?: string };

// Client logos in rows that move past each other: the first to the right, the next to the left, and so on. CSS only.
// Every client is on the screen at every moment: a row's list is exactly as wide as the window, and what leaves on one side comes in
// on the other. So the number of rows follows the window: 2 on laptops, 3 on tablets, 5 on phones; CSS shows one set.
// Each row holds its list twice and travels one list, so the loop has no seam. The second copy can be clicked but is hidden from
// screen readers and the Tab key. A mouse on the rows stops them; so does Tab, for its row. Reduced motion: the rows stand still.
const SETS = { wide: [9, 10], middle: [7, 6, 6], narrow: [4, 4, 4, 4, 3] };

export function LogoRows({ logos }: { logos: RowLogo[] }) {
  return (
    <section className={s.logos} aria-label="Client logos">
      {Object.entries(SETS).map(([set, sizes]) => (
        <div key={set} data-set={set}>
          {sizes.map((n, i) => {
            const from = sizes.slice(0, i).reduce((a, b) => a + b, 0), row = logos.slice(from, from + n);
            return (
              <div key={i} className={s.row} data-row-to={i % 2 ? "left" : "right"}>
                <div className={s.track}>
                  {[false, true].map((copy) => (
                    <ul key={String(copy)} aria-hidden={copy || undefined}>
                      {row.map((l) => {
                        const img = <Image src={`/clients/${l.file}.webp`} alt={l.name} width={l.width} height={l.height} loading="eager" draggable={false} />;
                        return <li key={l.file}>{l.href ? <Link href={l.href} prefetch={false} tabIndex={copy ? -1 : undefined}>{img}</Link> : <span>{img}</span>}</li>;
                      })}
                    </ul>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </section>
  );
}
