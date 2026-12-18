"use client";
import Image from "next/image";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import s from "./Projects.module.css";

// The photo strip on a project card: arrows step through the project's photos; dots and "1/3 Photos" show where you are.
// Without JS the first photo shows and the arrows do nothing.
export function ProjectPhotos({ photos, title, status, chip }: { photos: string[]; title: string; status: string; chip?: string }) {
  const [i, setI] = useState(0);
  const n = photos.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);
  return (
    <div className={s.photo}>
      <Image src={photos[i]} alt={`${title}, photo ${i + 1} of ${n}`} fill sizes="(max-width: 640px) 92vw, (max-width: 1100px) 46vw, 410px" />
      <span className={s.status}><i aria-hidden="true" />{status}</span>
      {chip && <span className={s.chip}>{chip}</span>}
      {n > 1 && (
        <>
          <button type="button" className={`${s.arrow} ${s.prev}`} onClick={() => go(-1)} aria-label={`Previous photo of ${title}`}>
            <Icon name="arrowLeft" size={16} />
          </button>
          <button type="button" className={`${s.arrow} ${s.next}`} onClick={() => go(1)} aria-label={`Next photo of ${title}`}>
            <Icon name="arrow" size={16} />
          </button>
          <span className={s.dots} aria-hidden="true">
            {photos.map((p, k) => <i key={p} className={k === i ? s.dotOn : undefined} />)}
          </span>
        </>
      )}
      <span className={s.count}>{i + 1}/{n} Photos</span>
    </div>
  );
}
