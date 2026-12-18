import { Icon } from "@/components/ui/Icon";
import s from "./Faq.module.css";

export type FaqItem = { q: string; a: string };

// Adler's FAQ accordion, built on <details> so it works without JS. The first answer starts open;
// the shared `name` makes the browser keep one answer open at a time, as Adler does.
export function Faq({ items, group = "faq" }: { items: FaqItem[]; group?: string }) {
  return (
    <div className={s.list}>
      {items.map((it, i) => (
        <details key={it.q} className={s.item} open={i === 0} {...{ name: group }}>
          <summary className={s.q}>
            <span>{it.q}</span>
            <Icon name="chevron" size={18} className={s.chev} />
          </summary>
          <div className={s.a}>{it.a}</div>
        </details>
      ))}
    </div>
  );
}
