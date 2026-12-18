"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { PROJECTS, type Project, type ProjectStatus } from "@/content/m/projects";
import { Icon } from "@/components/ui/Icon";
import s from "./ProjectsGallery.module.css";

type Filter = "All" | ProjectStatus;
const FILTERS: Filter[] = ["All", "Completed", "Ongoing"];
const count = (f: Filter) => (f === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.status === f).length);

function Chevron({ dir }: { dir: "l" | "r" }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === "l" ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
    </svg>
  );
}

function StatusPill({ status, big }: { status: ProjectStatus; big?: boolean }) {
  return (
    <span className={`${s.status} ${status === "Ongoing" ? s.ongoing : ""} ${big ? s.statusBig : ""}`}>
      <span className={s.statusDot} />
      <span>{status}</span>
    </span>
  );
}

/** Adler's projects section: centred head, segmented status filter, card grid, details modal. */
export function ProjectsGallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<Project | null>(null);
  const list = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.status === filter);
  // Old links to /projects#<slug> go to that project's own page.
  useEffect(() => {
    const p = PROJECTS.find((x) => x.slug === decodeURIComponent(location.hash.slice(1)));
    if (p) location.replace(`/projects/${p.slug}`);
  }, []);

  return (
    <section className={s.section}>
      <div className="wrap">
        <div className={s.head}>
          <span className={s.eyebrow}>Turnkey Execution Portfolio</span>
          <h2 className={s.title}>Project <span className="accent">Showcase &amp; History</span></h2>
          <p className={s.lead}>
            Click any project to view its scope, voltage, capacity and site photos. Use the card arrows to cycle through on-site photos.
          </p>
          <div className={s.filterWrap}>
            <div className={s.filterOuter}>
            <div className={s.filter} role="group" aria-label="Filter projects by status">
              {FILTERS.map((f) => (
                <button key={f} type="button" className={`${s.tab} ${filter === f ? s.tabOn : ""}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>
                  <span>{f.toUpperCase()}</span>
                  <span className={s.tabCount}>{count(f)}</span>
                  {filter === f && <span className={s.tabDot} aria-hidden="true" />}
                </button>
              ))}
            </div>
            </div>
          </div>
        </div>

        <ul className={s.grid}>
          {list.map((p, i) => <ProjectCard key={p.slug} p={p} eager={i < 4} onOpen={() => setOpen(p)} />)}
        </ul>
      </div>
      {open && <ProjectModal p={open} onClose={() => setOpen(null)} />}
    </section>
  );
}

function ProjectCard({ p, eager, onOpen }: { p: Project; eager: boolean; onOpen: () => void }) {
  const [i, setI] = useState(0);
  const n = p.photos.length;
  const step = (d: number) => setI((v) => (v + d + n) % n);
  return (
    <li className={s.card}>
      <div className={s.media}>
        <Image src={p.photos[i]} alt={`${p.title}, photo ${i + 1}`} fill sizes="(min-width: 1280px) 300px, (min-width: 1024px) 33vw, 50vw"
          loading={eager ? "eager" : "lazy"} className={s.img} />
        <span className={s.shade} aria-hidden="true" />
        <div className={s.chips}>
          <StatusPill status={p.status} />
          <span className={s.valueChip}>{p.voltage ?? "Approvals"}</span>
        </div>
        {n > 1 && (
          <>
            <button type="button" className={`${s.arrow} ${s.prev}`} aria-label="Previous photo" onClick={() => step(-1)}><Chevron dir="l" /></button>
            <button type="button" className={`${s.arrow} ${s.next}`} aria-label="Next photo" onClick={() => step(1)}><Chevron dir="r" /></button>
          </>
        )}
        <div className={s.foot}>
          <div className={s.dots} aria-hidden="true">
            {p.photos.map((_, k) => <span key={k} className={k === i ? s.dotOn : ""} />)}
          </div>
          <span className={s.countChip}>{i + 1}/{n} Photos</span>
        </div>
      </div>

      <div className={s.body}>
        <span className={s.cat}>{p.category}</span>
        <h3 className={s.cardTitle}>
          <button type="button" className={s.open} onClick={onOpen}>{p.title}</button>
        </h3>
        <p className={s.summary}>{p.summary}</p>
        <div className={s.meta}>
          <div className={s.row}>
            <span className={s.client} title={p.client}><Icon name="building" size={13} /><span>{p.client}</span></span>
            <span className={s.place} title={p.place}><Icon name="pin" size={13} /><span>{p.place}</span></span>
          </div>
          <div className={`${s.row} ${s.rowDash}`}>
            <span className={s.volt}><Icon name="bolt" size={13} />{p.voltage ?? "Liaisoning"}</span>
            {p.capacity && <span className={s.cap}><Icon name="trend" size={13} />{p.capacity}</span>}
          </div>
          <div className={`${s.row} ${s.rowLine}`}>
            <span className={s.view}><Icon name="eye" size={13} />View Details</span>
            <span className={s.go} aria-hidden="true">→</span>
          </div>
        </div>
      </div>
    </li>
  );
}

function ProjectModal({ p, onClose }: { p: Project; onClose: () => void }) {
  const [i, setI] = useState(0);
  const n = p.photos.length;
  const closeRef = useRef<HTMLButtonElement>(null);
  const step = (d: number) => setI((v) => (v + d + n) % n);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const html = document.documentElement;
    const old = html.style.overflow;
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setI((v) => (v + 1) % n);
      if (e.key === "ArrowLeft") setI((v) => (v - 1 + n) % n);
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); html.style.overflow = old; prev?.focus(); };
  }, [onClose, n]);

  const tiles: { icon: string; label: string; value: React.ReactNode; strong?: boolean; accent?: boolean }[] = [
    { icon: "building", label: "Client Name", value: p.contractor ? <>{p.client}<small className={s.via}>Through {p.contractor}</small></> : p.client, strong: true },
    { icon: "file", label: "Project Name", value: p.title, strong: true },
    { icon: "pin", label: "Location", value: p.place },
    { icon: "layers", label: "Project Type", value: p.category },
    { icon: "bolt", label: "Voltage Level", value: p.voltage ?? "Not applicable", strong: true },
    { icon: "trend", label: "Capacity", value: p.capacity ?? "Not stated", strong: true },
    { icon: "hardhat", label: "Work Awarded", value: p.work ?? "Electrical works" },
    { icon: "clock", label: "Status", value: <span className={p.status === "Ongoing" ? s.ongoingText : s.doneText}>{p.status}</span>, strong: true },
  ];

  return (
    <div className={s.overlay} role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
      <div className={s.backdrop} onClick={onClose} />
      <div className={s.modal}>
        <header className={s.mHead}>
          <div className={s.mHeadText}>
            <span className={`${s.mDot} ${p.status === "Ongoing" ? s.mDotOngoing : ""}`} />
            <div className={s.mTitleWrap}>
              <div className={s.mTitleRow}>
                <h3 id="project-modal-title" className={s.mTitle}>{p.title}</h3>
                <span className={s.mStatus}>{p.status}</span>
              </div>
              <span className={s.mSub}>{p.client} • {p.place}</span>
            </div>
          </div>
          <button ref={closeRef} type="button" className={s.close} aria-label="Close project details" onClick={onClose}><Icon name="close" size={18} /></button>
        </header>

        <div className={s.mBody}>
          <div className={s.block}>
            <div className={s.blockHead}>
              <div className={s.blockTitle}>
                <span className={s.blockIcon}><Icon name="file" size={15} /></span>
                <div>
                  <span className={s.blockEyebrow}>Project Specification</span>
                  <h4 className={s.h4}>Project Information</h4>
                </div>
              </div>
              <div className={s.headValue}>
                <span>Voltage Level</span>
                <strong>{p.voltage ?? "Approvals"}</strong>
              </div>
            </div>
            <div className={s.tiles}>
              {tiles.map((t) => (
                <div key={t.label} className={s.tile}>
                  <span className={s.tileLabel}><Icon name={t.icon} size={12} />{t.label}</span>
                  <p className={t.strong ? s.tileStrong : s.tileValue}>{t.value}</p>
                </div>
              ))}
            </div>
            <div className={s.scope}>
              <span className={s.blockEyebrow}>Overview &amp; Engineering Scope</span>
              {(p.scope ?? p.summary).split("\n\n").map((para, k) => <p key={k} className={s.scopeText}>{para}</p>)}
              {p.deliverables && (
                <div className={s.deliver}>
                  <h5 className={s.h5}><Icon name="shield" size={14} />Key Technical Deliverables:</h5>
                  <ul className={s.dList}>
                    {p.deliverables.map((d) => <li key={d}><Icon name="check" size={14} /><span>{d}</span></li>)}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div className={`${s.block} ${s.galleryBlock}`}>
            <div className={s.blockHead}>
              <div className={s.blockTitle}>
                <span className={s.blockIcon}><Icon name="eye" size={15} /></span>
                <div>
                  <span className={s.blockEyebrow}>Visual Documentation</span>
                  <h4 className={s.h4}>Project Images ({n} Photos)</h4>
                </div>
              </div>
              <span className={s.photoOf}>Photo {i + 1} of {n}</span>
            </div>
            <div className={s.stage}>
              <Image src={p.photos[i]} alt={`${p.title}, photo ${i + 1} of ${n}`} fill sizes="(min-width: 1024px) 960px, 100vw" className={s.stageImg} />
              <span className={s.stageChip}>Photo {i + 1} of {n}</span>
              <span className={`${s.stageStatus} ${p.status === "Ongoing" ? s.ongoing : ""}`}>{p.status === "Completed" ? "Completed (100%)" : "Ongoing"}</span>
              {n > 1 && (
                <>
                  <button type="button" className={`${s.bigArrow} ${s.prev}`} aria-label="Previous photo" onClick={() => step(-1)}><Chevron dir="l" /></button>
                  <button type="button" className={`${s.bigArrow} ${s.next}`} aria-label="Next photo" onClick={() => step(1)}><Chevron dir="r" /></button>
                </>
              )}
            </div>
            <div className={s.thumbs}>
              {p.photos.map((ph, k) => (
                <button key={ph + k} type="button" className={`${s.thumb} ${k === i ? s.thumbOn : ""}`} aria-label={`Show photo ${k + 1}`} aria-current={k === i} onClick={() => setI(k)}>
                  <Image src={ph} alt="" fill sizes="112px" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <footer className={s.mFoot}>
          <span>Marriotz Electromech &amp; Engineering Projects • Turnkey Electrical Contractor</span>
          <button type="button" className={s.closeBtn} onClick={onClose}>Close Gallery</button>
        </footer>
      </div>
    </div>
  );
}
