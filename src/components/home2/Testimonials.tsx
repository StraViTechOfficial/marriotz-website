"use client";
import Image from "next/image";
import { useState } from "react";
import { Tag } from "@/components/ui/ui";
import { Icon } from "@/components/ui/Icon";
import { TESTIMONIALS } from "@/content/m/testimonials";
import s from "./Testimonials.module.css";

// Adler home, section 9: left-aligned head with arrows, one wide card: dark photo panel naming the client, quote on the right, dots.
// The first testimonial is in the HTML; the arrows and dots need JS.
export function Testimonials() {
  const [i, setI] = useState(0);
  const n = TESTIMONIALS.length;
  const t = TESTIMONIALS[i];
  const go = (d: number) => setI((v) => (v + d + n) % n);

  return (
    <section className="section section-tint" aria-roledescription="carousel" aria-label="Client feedback">
      <div className="wrap">
        <div className={s.head}>
          <div className={s.headText}>
            <Tag both={false}>Client feedback</Tag>
            <h2 className={s.h2}>What Our Clients <span className="accent">Say</span></h2>
          </div>
          <div className={s.arrows}>
            <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial"><Icon name="arrowLeft" size={18} /></button>
            <button type="button" onClick={() => go(1)} aria-label="Next testimonial"><Icon name="arrow" size={18} /></button>
          </div>
        </div>

        <figure className={s.card} aria-live="polite">
          <div className={s.side}>
            <Image src="/img/home/lineman-220kv.jpg" alt="" fill sizes="(max-width: 760px) 100vw, 320px" />
            <p className={s.sideText}>
              <span>Client · {t.work}</span>
              {t.client}
            </p>
          </div>
          <div className={s.main}>
            <blockquote className={s.quote}>“{t.quote}”</blockquote>
            <figcaption className={s.by}>
              <span className={s.avatar} aria-hidden="true">{t.client.charAt(0)}</span>
              <span>
                <strong>{t.client}</strong>
                <small>{t.work} · <b>{t.place}</b></small>
              </span>
            </figcaption>
            <div className={s.dots}>
              {TESTIMONIALS.map((x, k) => (
                <button key={x.client} type="button" className={k === i ? s.dotOn : undefined} onClick={() => setI(k)}
                  aria-label={`Testimonial ${k + 1} of ${n}: ${x.client}`} aria-current={k === i || undefined} />
              ))}
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
