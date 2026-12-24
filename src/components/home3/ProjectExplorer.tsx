"use client";
import Image from "next/image";
import { Select } from "@/components/forms/Select";
import { SHIMMER } from "@/lib/shimmer";
import { photoAlt } from "@/lib/seo/alt";
import Link from "@/components/ui/Link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { PhoneBar, PhoneSheet, type Group } from "@/components/projects3/PhoneFilter";
import s from "./Reach.module.css";

export type Row = {
  slug: string; title: string; client: string; place: string; district?: string; sector: string;
  status: "Completed" | "Ongoing"; voltage?: string; photo: string; photos?: number; work?: string; services: string[];
};
type View = "grid" | "map";
type Pin = { name: string; x: number; y: number; tag: [number, number, "w" | "e"] };
const HOME = "Pune"; // head office: Rahatani, Pune
const VB = { x: -165, y: -12, w: 980, h: 684 }; // the map (800 x 435) plus sea to the west for the coast tags
// Phones: the west of the state fills the width (all eight districts are there), with tags big enough for a thumb
const VB_PHONE = { x: -152, y: 24, w: 620, h: 620 };
const PHONE_TAGS: Record<string, [number, number, "w" | "e"]> = {
  Palghar: [-6, 176, "w"], Thane: [-6, 254, "w"], Mumbai: [-6, 332, "w"], Raigad: [-6, 410, "w"], Ratnagiri: [-6, 505, "w"],
  Pune: [228, 318, "e"], Satara: [236, 478, "e"], Akola: [330, 62, "e"],
};
const STEP = 10; // projects shown at a time in the phone list
const SAVED = "projects-shown";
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
  // Phones only, from here to `const list`; on laptops `phone` stays false and none of it runs
  const [phone, setPhone] = useState(false);
  const [rail, setRail] = useState(false); // map view under 700 px: the projects are a swipe rail
  const [front, setFront] = useState(0); // the rail card in front
  const [shown, setShown] = useState(STEP);
  const [grew, setGrew] = useState(false);
  const [sheet, setSheet] = useState(false);
  const top = useRef<HTMLDivElement>(null), railBox = useRef<HTMLUListElement>(null), cards = useRef<HTMLUListElement>(null);
  const pushed = useRef(false), late = useRef(false), before = useRef(""), now = useRef<Pick>(EMPTY);
  now.current = pick;
  useEffect(() => {
    const a = matchMedia("(max-width: 899px)"), b = matchMedia("(max-width: 699px)");
    const read = () => { setPhone(a.matches); setRail(b.matches); if (!a.matches && pushed.current) history.back(); };
    read(); a.addEventListener("change", read); b.addEventListener("change", read);
    return () => { a.removeEventListener("change", read); b.removeEventListener("change", read); };
  }, []);
  const toTop = () => {
    const el = top.current, nav = parseFloat(getComputedStyle(document.documentElement).fontSize) * 4.5; // --nav-h
    if (el && el.getBoundingClientRect().top < nav - 1) scrollTo({ top: el.getBoundingClientRect().top + scrollY - nav, behavior: "instant" });
  };
  // The open sheet is one step in the browser's history, so Back closes it
  const openSheet = () => {
    before.current = JSON.stringify(pick);
    history.pushState({ ...history.state }, ""); pushed.current = true; setSheet(true);
  };
  const closeSheet = () => { if (pushed.current) history.back(); };
  useEffect(() => {
    const back = () => {
      if (!pushed.current) return;
      pushed.current = false; late.current = true; setSheet(false);
      if (JSON.stringify(now.current) !== before.current) setTimeout(toTop, 60); // a new list is read from its start
    };
    addEventListener("popstate", back);
    return () => removeEventListener("popstate", back);
  }, []);
  const choose = (p: Pick) => { setPick(p); setShown(STEP); setGrew(false); setFront(0); railBox.current?.scrollTo({ left: 0, behavior: "instant" }); };
  const look = (v: View) => { setView(v); setFront(0); toTop(); };
  const more = () => {
    const from = shown;
    setShown(from + STEP); setGrew(true);
    requestAnimationFrame(() => requestAnimationFrame(() => (cards.current ?? railBox.current)?.children[from]?.querySelector("a")?.focus({ preventScroll: true })));
  };
  const onRail = () => {
    const el = railBox.current, one = el?.children[1] as HTMLElement | undefined, first = el?.children[0] as HTMLElement | undefined;
    if (!rail || !el || !first || !one) return;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    setFront(end ? el.children.length - 1 : Math.round(el.scrollLeft / (one.offsetLeft - first.offsetLeft)));
  };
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
    // Back from a project's page: the phone list is as long as it was left
    try { const [q0, n] = (sessionStorage.getItem(SAVED) ?? "").split("|"); if (n && q0 === location.search) setShown(+n || STEP); } catch { /* storage is off */ }
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!ready || sheet) return;
    const q = new URLSearchParams(location.search);
    (Object.keys(pick) as (keyof Pick)[]).forEach((k) => (pick[k] ? q.set(k, pick[k]) : q.delete(k)));
    if (views.length > 1 && view !== views[0]) q.set("view", view); else q.delete("view");
    const qs = q.toString();
    const url = `${location.pathname}${qs ? `?${qs}` : ""}${location.hash}`;
    // After the phone sheet, Next is still putting back the address from before it opened: write ours last
    if (late.current) { late.current = false; setTimeout(() => history.replaceState(null, "", url), 80); return; }
    history.replaceState(history.state, "", url);
  }, [pick, view, ready, views, sheet]);
  useEffect(() => {
    if (!ready || !phone || sheet) return;
    const t = setTimeout(() => { try { sessionStorage.setItem(SAVED, `${location.search}|${shown}`); } catch { /* storage is off */ } }, 120);
    return () => clearTimeout(t);
  }, [ready, phone, sheet, shown, pick, view]);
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

  // On the phone rail the map follows the card in front; on a laptop it follows the pointer
  const lit = phone ? (rail ? list[front]?.district ?? "" : "") : hover;
  // Map outlines come from the server; shade and mark them here.
  useEffect(() => {
    svg.current?.querySelectorAll<SVGPathElement>("[data-district]").forEach((el) => {
      const d = el.dataset.district!;
      el.dataset.lit = String(level(byDistrict[d] ?? 0));
      el.toggleAttribute("data-picked", pick.district === d);
      el.toggleAttribute("data-hover", lit === d);
    });
  }, [byDistrict, pick.district, lit, view]);

  const set = (k: keyof Pick, v: string) => setPick((p) => ({ ...p, [k]: p[k] === v ? "" : v }));
  const at = (e: React.MouseEvent) => { const el = (e.target as Element).closest<SVGElement>("[data-district],[data-pin]"); return el?.dataset.district ?? el?.dataset.pin ?? ""; };
  const onMap = (e: React.MouseEvent) => {
    const d = at(e);
    if (!d || !byDistrict[d]) return;
    if (phone) choose({ ...pick, district: pick.district === d ? "" : d }); else set("district", d);
  };
  const onMove = (e: React.MouseEvent) => {
    if (phone) return;
    const d = at(e);
    setHover(d && byDistrict[d] ? d : "");
  };
  const active = pick.district || pick.sector || pick.status || pick.work;
  const workLabel = works.find((w) => w.slug === pick.work)?.label;
  const districtLabel = pick.district === NONE ? "Maharashtra, town not listed" : pick.district;

  // The phone sheet's groups and the chosen filters, as chips above the list
  const groups: Group[] = [
    { name: "sector", title: "Sector", value: pick.sector, choices: SECTORS.map((v) => ({ key: v, label: v, n: count("sector", v) })) },
    { name: "work", title: "Work", value: pick.work, choices: works.map((w) => ({ key: w.slug, label: w.label, n: count("work", w.slug) })) },
    { name: "district", title: "District", value: pick.district, choices: [...pins.map((p) => ({ key: p.name, label: p.name, n: byDistrict[p.name] ?? 0 })), { key: NONE, label: "Town not listed", n: unpinned }] },
    { name: "status", title: "Status", value: pick.status, choices: ["Completed", "Ongoing"].map((v) => ({ key: v, label: v, n: count("status", v) })) },
  ];
  const chosen = groups.flatMap((g) => g.choices.filter((c) => c.key === g.value).map((c) => ({ group: g.name as keyof Pick, label: c.label })));
  const box = phone ? VB_PHONE : VB;
  const spot = pins.find((p) => p.name === (lit || pick.district));

  return (
    <div className={s.explorer} data-ready={ready || undefined} ref={top}>
      <PhoneBar count={list.length} picked={chosen.length} view={view} views={views} open={sheet} onOpen={openSheet} onView={(v) => look(v as View)} />
      <PhoneSheet open={sheet} count={list.length} picked={chosen.length} groups={groups} onClose={closeSheet} onClear={() => choose(EMPTY)}
        onPick={(g, v) => choose({ ...pick, [g]: pick[g as keyof Pick] === v ? "" : v })} />
      <div className={s.filters} role="group" aria-label="Filter projects">
        <div className={s.chips}>
          <button type="button" className={s.chip} aria-pressed={!pick.sector} onClick={() => setPick((p) => ({ ...p, sector: "" }))}>All sectors</button>
          {SECTORS.map((v) => { const n = count("sector", v); return (
            <button key={v} type="button" className={s.chip} aria-pressed={pick.sector === v} disabled={!n} onClick={() => set("sector", v)}>{v} <span>{n}</span></button>
          ); })}
        </div>
        <div className={s.selects}>
          <label className={s.select}><span>Work</span>
            <Select look="box" label="Work" value={pick.work} onChange={(work) => setPick((p) => ({ ...p, work }))}
              options={[{ value: "", label: "All kinds of work" }, ...works.map((w) => ({ value: w.slug, label: `${w.label} (${count("work", w.slug)})` }))]} />
          </label>
          <label className={s.select}><span>District</span>
            <Select look="box" label="District" value={pick.district} onChange={(district) => setPick((p) => ({ ...p, district }))}
              options={[{ value: "", label: "All districts" }, ...pins.map((p) => ({ value: p.name, label: `${p.name} (${byDistrict[p.name] ?? 0})`, disabled: !byDistrict[p.name] })),
                { value: NONE, label: `Maharashtra, town not listed (${unpinned})`, disabled: !unpinned }]} />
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
          {chosen.length ? (
            <div className={s.chosen}>
              {chosen.map((c) => (
                <button key={c.group} type="button" aria-label={`Remove filter: ${c.label}`} onClick={() => choose({ ...pick, [c.group]: "" })}>{c.label}
                  <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1l8 8M9 1L1 9" /></svg></button>
              ))}
              {chosen.length > 1 ? <button type="button" className={s.chosenAll} onClick={() => choose(EMPTY)}>Clear all</button> : null}
            </div>
          ) : null}
          <ul className={s.cards} key={round} ref={cards}>
            {list.map((r, i) => (
              <li key={r.slug} data-lead={i % STEP === 0 || undefined} data-more={i >= shown || undefined} data-fresh={(grew ? i >= shown - STEP : round > 1) || undefined}
                style={{ ["--i" as string]: Math.min(i, 8), ["--j" as string]: i % STEP } as React.CSSProperties}>
                <Link href={`/projects/${r.slug}`} className={s.card}>
                  <span className={s.cardPhoto}>
                    <Image src={r.photo} alt={photoAlt(r.title, r.photo)} fill placeholder={SHIMMER} sizes={i % STEP === 0 ? "(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw" : "(max-width: 599px) 112px, (max-width: 1100px) 50vw, 33vw"} />
                    {r.status === "Ongoing" ? <span className={`${s.cardStatus} ${s.cardOngoing}`}>Ongoing</span> : null /* most are completed: mark only the exceptions */}
                    {r.voltage ? <span className={s.cardKv}>{r.voltage}</span> : null}
                  </span>
                  <span className={s.cardText}>
                    <small><b>{r.sector}</b>{r.place}</small>
                    <strong>{r.title}</strong>
                    <span>{r.client}</span>
                    {r.voltage ? <em className={s.rowKv}>{r.voltage}</em> : null}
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
          {list.length > shown ? <button type="button" className={s.more} onClick={more}>Show {Math.min(STEP, list.length - shown)} more</button> : null}
        </div>
      ) : (
      <div className={s.body}>
        <figure className={s.map} data-in={inView || !ready || undefined}>
          <div>
          <svg ref={svg} viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`} role={phone ? "group" : "img"} aria-label="Map of Maharashtra with the districts where the listed projects are"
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
            {phone ? <g className={s.marker} data-on={spot ? "" : undefined} style={spot ? { transform: `translate(${spot.x}px, ${spot.y}px)` } : undefined}><circle r="17" /></g> : null}
            {phone ? pins.map((p) => {
              const n = byDistrict[p.name] ?? 0, [tx, ty, side] = PHONE_TAGS[p.name] ?? p.tag, w = p.name.length * 9.6 + (n > 9 ? 62 : 48), x0 = side === "w" ? tx - w : tx;
              const go = () => n && choose({ ...pick, district: pick.district === p.name ? "" : p.name });
              return (
                <g key={p.name} className={s.pin} data-pin={p.name} data-on={n ? "" : undefined} data-picked={pick.district === p.name || undefined} data-hover={lit === p.name || undefined}
                  role="button" tabIndex={n ? 0 : -1} aria-pressed={pick.district === p.name} aria-disabled={!n || undefined} aria-label={`${p.name}, ${n} ${n === 1 ? "project" : "projects"}`}
                  onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } }}>
                  <path className={s.leader} d={`M${p.x} ${p.y}L${tx} ${ty}`} />
                  <circle className={s.spot} cx={p.x} cy={p.y} r="6" />
                  <g transform={`translate(${x0} ${ty - 21})`}>
                    <rect className={s.hit} x="-6" y="-18" width={w + 12} height="78" />
                    <g className={s.tag}><rect width={w} height="42" /><text x="11" y="30">{p.name}</text><text className={s.tagN} x={w - 11} y="30">{n}</text></g>
                  </g>
                </g>
              );
            }) : pins.map((p, i) => {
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
          <div className={s.railHead}>
            {rail && list.length > 1 ? <p><b>{front + 1}</b> of {list.length}</p> : null}
            {pick.district ? <button type="button" onClick={() => choose({ ...pick, district: "" })}>All districts</button>
              : unpinned ? <button type="button" onClick={() => choose({ ...pick, district: NONE })}>Town not listed ({unpinned})</button> : null}
          </div>
          <ul className={s.list} ref={railBox} onScroll={onRail}>
            {list.map((r, i) => (
              <li key={r.slug} data-more={i >= shown || undefined} onMouseEnter={() => !phone && r.district && setHover(r.district)} onMouseLeave={() => setHover("")}>
                <Link href={`/projects/${r.slug}`} className={s.row} onFocus={() => r.district && setHover(r.district)} onBlur={() => setHover("")}>
                  <span className={s.thumb}><Image src={r.photo} alt={photoAlt(r.title, r.photo)} fill sizes="(max-width: 899px) 112px, 72px" /></span>
                  <span className={s.rowText}>
                    <b>{r.title}</b>
                    <small>{r.client}</small>
                    <small className={s.rowMeta}>{r.place}{r.voltage ? ` · ${r.voltage.replace(/ /g, "\u00a0")}` : ""}</small>
                  </span>
                  <span className={`${s.badge} ${r.status === "Ongoing" ? s.ongoing : ""}`}>{r.status}</span>
                </Link>
              </li>
            ))}
            {!list.length ? <li className={s.empty}>No project matches this choice. <button type="button" onClick={() => setPick(EMPTY)}>Show all</button></li> : null}
          </ul>
          {!rail && list.length > shown ? <button type="button" className={s.more} onClick={more}>Show {Math.min(STEP, list.length - shown)} more</button> : null}
        </div>
      </div>
      )}
    </div>
  );
}
