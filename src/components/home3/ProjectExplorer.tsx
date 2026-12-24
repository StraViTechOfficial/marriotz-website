"use client";
import Image from "next/image";
import Link from "@/components/ui/Link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import s from "./Reach.module.css";

export type Row = {
  slug: string; title: string; client: string; place: string; district?: string; sector: string;
  status: "Completed" | "Ongoing"; voltage?: string; photo: string; photos?: number; work?: string; services: string[];
};
type View = "grid" | "map";
type Pin = { name: string; x: number; y: number; tag: [number, number, "w" | "e"] };
const HOME = "Pune"; // head office: Rahatni, Pune
const VB = { x: -165, y: -12, w: 980, h: 684 }; // the map (800 x 435) plus sea to the west for the coast tags
type Work = { slug: string; label: string };
type Pick = { district: string; sector: string; status: string; work: string };
const NONE = "none"; // the "location not stated" choice
const EMPTY: Pick = { district: "", sector: "", status: "", work: "" };
const SECTORS = ["Utility", "Industrial", "Commercial", "Infrastructure", "Residential", "Renewable"];

const match = (r: Row, p: Pick, skip?: keyof Pick) =>
  (skip === "district" || !p.district || (p.district === NONE ? !r.district : r.district === p.district)) &&
  (skip === "sector" || !p.sector || r.sector === p.sector) &&
  (skip === "status" || !p.status || r.status === p.status) &&
  (skip === "work" || !p.work || r.services.includes(p.work));
const level = (n: number) => (n === 0 ? 0 : n === 1 ? 1 : n < 5 ? 2 : 3);

// The interactive part of Home 7: filters, map highlights and the list, kept in step and in the URL.
export function ProjectExplorer({ rows, pins, works, size, views = ["map"], children }: { rows: Row[]; pins: Pin[]; works: Work[]; size: [number, number]; views?: View[]; children: ReactNode }) {
  const [pick, setPick] = useState<Pick>(EMPTY);
  // /projects: photo grid first, the map one click away (?view=map). Home: the map only.
  const [view, setView] = useState<View>(views[0]);
  const [round, setRound] = useState(0); // bumps on every filter change, so the grid's cards settle in again
  const [hover, setHover] = useState("");
  const [ready, setReady] = useState(false);
  const svg = useRef<SVGSVGElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = svg.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) { setInView(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { rootMargin: "0px 0px -20% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Read the choice from the URL once (service cards link in with ?work=), then keep the URL in step.
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const p = { district: q.get("district") ?? "", sector: q.get("sector") ?? "", status: q.get("status") ?? "", work: q.get("work") ?? "" };
    if (p.district || p.sector || p.status || p.work) setPick(p);
    const v = q.get("view") as View | null;
    if (v && views.includes(v)) setView(v);
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!ready) return;
    const q = new URLSearchParams(location.search);
    (Object.keys(pick) as (keyof Pick)[]).forEach((k) => (pick[k] ? q.set(k, pick[k]) : q.delete(k)));
    if (views.length > 1 && view !== views[0]) q.set("view", view); else q.delete("view");
    const qs = q.toString();
    history.replaceState(history.state, "", `${location.pathname}${qs ? `?${qs}` : ""}${location.hash}`);
  }, [pick, view, ready, views]);
  useEffect(() => { if (ready) setRound((n) => n + 1); }, [pick, ready]);

  const list = useMemo(() => rows.filter((r) => match(r, pick)), [rows, pick]);
  // Counts per district for the other filters (so the map shows where the chosen kind of work was done).
  const byDistrict = useMemo(() => {
    const c: Record<string, number> = {};
    for (const r of rows) if (r.district && match(r, pick, "district")) c[r.district] = (c[r.district] ?? 0) + 1;
    return c;
  }, [rows, pick]);
  const count = (k: keyof Pick, v: string) => rows.filter((r) => match(r, { ...pick, [k]: v }, undefined)).length;
  const unpinned = rows.filter((r) => !r.district && match(r, pick, "district")).length;

  // Map outlines come from the server; shade and mark them here.
  useEffect(() => {
    svg.current?.querySelectorAll<SVGPathElement>("[data-district]").forEach((el) => {
      const d = el.dataset.district!;
      el.dataset.lit = String(level(byDistrict[d] ?? 0));
      el.toggleAttribute("data-picked", pick.district === d);
      el.toggleAttribute("data-hover", hover === d);
    });
  }, [byDistrict, pick.district, hover, view]);

  const set = (k: keyof Pick, v: string) => setPick((p) => ({ ...p, [k]: p[k] === v ? "" : v }));
  const at = (e: React.MouseEvent) => { const el = (e.target as Element).closest<SVGElement>("[data-district],[data-pin]"); return el?.dataset.district ?? el?.dataset.pin ?? ""; };
  const onMap = (e: React.MouseEvent) => {
    const d = at(e);
    if (d && byDistrict[d]) set("district", d);
  };
  const onMove = (e: React.MouseEvent) => {
    const d = at(e);
    setHover(d && byDistrict[d] ? d : "");
  };
  const active = pick.district || pick.sector || pick.status || pick.work;
  const workLabel = works.find((w) => w.slug === pick.work)?.label;
  const districtLabel = pick.district === NONE ? "Maharashtra, town not listed" : pick.district;

  return (
    <div className={s.explorer} data-ready={ready || undefined}>
      <div className={s.filters} role="group" aria-label="Filter projects">
        <div className={s.chips}>
          <button type="button" className={s.chip} aria-pressed={!pick.sector} onClick={() => setPick((p) => ({ ...p, sector: "" }))}>All sectors</button>
          {SECTORS.map((v) => { const n = count("sector", v); return (
            <button key={v} type="button" className={s.chip} aria-pressed={pick.sector === v} disabled={!n} onClick={() => set("sector", v)}>{v} <span>{n}</span></button>
          ); })}
        </div>
        <div className={s.selects}>
          <label className={s.select}><span>Work</span>
            <select value={pick.work} onChange={(e) => setPick((p) => ({ ...p, work: e.target.value }))}>
              <option value="">All kinds of work</option>
              {works.map((w) => <option key={w.slug} value={w.slug}>{w.label} ({count("work", w.slug)})</option>)}
            </select>
          </label>
          <label className={s.select}><span>District</span>
            <select value={pick.district} onChange={(e) => setPick((p) => ({ ...p, district: e.target.value }))}>
              <option value="">All districts</option>
              {pins.map((p) => <option key={p.name} value={p.name} disabled={!byDistrict[p.name]}>{p.name} ({byDistrict[p.name] ?? 0})</option>)}
              <option value={NONE} disabled={!unpinned}>Maharashtra, town not listed ({unpinned})</option>
            </select>
          </label>
          <div className={s.right}>
          <div className={s.status} role="group" aria-label="Status">
            {["", "Completed", "Ongoing"].map((v) => (
              <button key={v || "all"} type="button" aria-pressed={pick.status === v} onClick={() => setPick((p) => ({ ...p, status: v }))}>{v || "All"}</button>
            ))}
          </div>
          {views.length > 1 ? (
            <div className={s.views} role="group" aria-label="View">
              {views.map((v) => (
                <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}>
                  {v === "grid"
                    ? <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2h5v5H2zM9 2h5v5H9zM2 9h5v5H2zM9 9h5v5H9z" /></svg>
                    : <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.5 3.5l4-1.5 5 2 4-1.5v10l-4 1.5-5-2-4 1.5zM5.5 2v10M10.5 4v10" /></svg>}
                  {v === "grid" ? "Grid" : "Map"}
                </button>
              ))}
            </div>
          ) : null}
          </div>
        </div>
      </div>

      {view === "grid" ? (
        <div className={s.gridView}>
          <div className={s.gridHead}>
            <p aria-live="polite"><b>{list.length}</b> {list.length === 1 ? "project" : "projects"}
              {districtLabel ? <> in <b>{districtLabel}</b></> : null}{workLabel ? <> · {workLabel}</> : null}</p>
            {active ? <button type="button" className={s.clear} onClick={() => setPick(EMPTY)}>Clear</button> : null}
          </div>
          <ul className={s.cards} key={round}>
            {list.map((r, i) => (
              <li key={r.slug} style={{ ["--i" as string]: Math.min(i, 8) } as React.CSSProperties}>
                <Link href={`/projects/${r.slug}`} className={s.card}>
                  <span className={s.cardPhoto}>
                    <Image src={r.photo} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw" />
                    {r.status === "Ongoing" ? <span className={`${s.cardStatus} ${s.cardOngoing}`}>Ongoing</span> : null /* most are completed: mark only the exceptions */}
                    {r.voltage ? <span className={s.cardKv}>{r.voltage}</span> : null}
                  </span>
                  <span className={s.cardText}>
                    <small><b>{r.sector}</b>{r.place}</small>
                    <strong>{r.title}</strong>
                    <span>{r.client}</span>
                  </span>
                  <span className={s.cardFoot}>
                    <span>{r.work ?? (r.photos && r.photos > 1 ? `${r.photos} site photos` : "")}</span>
                    <svg viewBox="0 0 18 12" aria-hidden="true"><path d="M0 6h16M11 1l5 5-5 5" /></svg>
                  </span>
                </Link>
              </li>
            ))}
            {!list.length ? <li className={s.empty}>No project matches this choice. <button type="button" onClick={() => setPick(EMPTY)}>Show all</button></li> : null}
          </ul>
        </div>
      ) : (
      <div className={s.body}>
        <figure className={s.map} data-in={inView || !ready || undefined}>
          <div className={s.mapScroll}>
          <svg ref={svg} viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} role="img" aria-label="Map of Maharashtra with the districts where the listed projects are"
            onClick={onMap} onMouseMove={onMove} onMouseLeave={() => setHover("")}>
            <defs>
              {/* Dot fields: grey for districts without work, amber, denser and darker, the more projects */}
              {[["d0", "#f3f1ec", "#cdc9c0", 1.45], ["d1", "#fbf0d8", "#f2b445", 1.75], ["d2", "#f9e5bb", "#ec9c0f", 2.05], ["d3", "#f7d9a0", "#d68300", 2.35],
                ["dh", "#fde3ad", "#c97700", 2.35], ["dp", "#24282c", "#fca80c", 2.25]].map(([id, bg, dot, r]) => (
                <pattern key={id as string} id={`mh-${id}`} width="7" height="7" patternUnits="userSpaceOnUse">
                  <rect width="7" height="7" fill={bg as string} /><circle cx="3.5" cy="3.5" r={r as number} fill={dot as string} />
                </pattern>
              ))}
            </defs>
            {/* Drawing-sheet grid: faint lines with small crosses where they meet */}
            <g className={s.grid} aria-hidden="true">
              {Array.from({ length: 13 }, (_, i) => VB.x + 10 + i * 80).map((x) => <line key={`x${x}`} x1={x} y1={VB.y} x2={x} y2={VB.y + VB.h} />)}
              {Array.from({ length: 9 }, (_, i) => VB.y + 30 + i * 80).map((y) => <line key={`y${y}`} x1={VB.x} y1={y} x2={VB.x + VB.w} y2={y} />)}
            </g>
            <g className={s.districts}>{children}</g>
            <g className={s.north} transform={`translate(${VB.x + VB.w - 36} ${VB.y + 34})`} aria-hidden="true">
              <path d="M0 -18L7 6L0 1L-7 6Z" /><text y="22">N</text>
            </g>
            {pins.map((p, i) => {
              const n = byDistrict[p.name] ?? 0, [tx, ty, side] = p.tag, label = p.name === HOME ? `${p.name} · head office` : p.name;
              const w = label.length * 8.6 + 52, x0 = side === "w" ? tx - w : tx;
              return (
                <g key={p.name} className={s.pin} data-pin={p.name} data-on={n ? "" : undefined} data-picked={pick.district === p.name || undefined}
                  data-hover={hover === p.name || undefined} style={{ ["--i" as string]: i } as React.CSSProperties}>
                  <path className={s.leader} d={`M${p.x} ${p.y}L${side === "w" ? tx : tx} ${ty}`} />
                  {p.name === HOME ? <circle className={s.ring} cx={p.x} cy={p.y} r="9" /> : null}
                  <circle className={s.spot} cx={p.x} cy={p.y} r="4" />
                  <g transform={`translate(${x0} ${ty - 15})`}>
                    <g className={s.tag}>
                      <rect width={w} height="30" />
                      <text x="11" y="20">{label}</text>
                      <text className={s.tagN} x={w - 11} y="20">{n}</text>
                    </g>
                  </g>
                </g>
              );
            })}
          </svg>
          </div>
          <p className={s.swipe} aria-hidden="true">Swipe the map →</p>
          {hover ? <p className={s.tip} aria-hidden="true">{hover}, {byDistrict[hover]} {byDistrict[hover] === 1 ? "project" : "projects"}</p> : null}
          <figcaption className={s.legend}>
            <span><i className={s.k1} />1 project</span><span><i className={s.k2} />2 to 4</span><span><i className={s.k3} />5 or more</span>
            <span><i className={s.kHome} />Head office</span>
            <small>District outlines: geoBoundaries, ODbL</small>
          </figcaption>
        </figure>

        <div className={s.listBox}>
          <div className={s.listHead}>
            <p aria-live="polite"><b>{list.length}</b> {list.length === 1 ? "project" : "projects"}
              {districtLabel ? <> in <b>{districtLabel}</b></> : null}{workLabel ? <> · {workLabel}</> : null}</p>
            {active ? <button type="button" className={s.clear} onClick={() => setPick(EMPTY)}>Clear</button> : null}
          </div>
          <ul className={s.list}>
            {list.map((r) => (
              <li key={r.slug} onMouseEnter={() => r.district && setHover(r.district)} onMouseLeave={() => setHover("")}>
                <Link href={`/projects/${r.slug}`} className={s.row} onFocus={() => r.district && setHover(r.district)} onBlur={() => setHover("")}>
                  <span className={s.thumb}><Image src={r.photo} alt="" fill sizes="72px" /></span>
                  <span className={s.rowText}>
                    <b>{r.title}</b>
                    <small>{r.client}</small>
                    <small className={s.rowMeta}>{r.place}{r.voltage ? ` · ${r.voltage}` : ""}</small>
                  </span>
                  <span className={`${s.badge} ${r.status === "Ongoing" ? s.ongoing : ""}`}>{r.status}</span>
                </Link>
              </li>
            ))}
            {!list.length ? <li className={s.empty}>No project matches this choice. <button type="button" onClick={() => setPick(EMPTY)}>Show all</button></li> : null}
          </ul>
        </div>
      </div>
      )}
    </div>
  );
}
