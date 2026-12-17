import Image from "next/image";
import { photos } from "@/content/photos";
import s from "./Word.module.css";

// Quoted as it stands on marriotz.com (first two sentences).
export function Word() {
  return (
    <section className={s.word} aria-label="A client's word">
      <Image src={photos.hvBreaker.src} alt={photos.hvBreaker.alt} width={1000} height={1000} sizes="(max-width: 820px) 100vw, 42vw" />
      <figure>
        <blockquote>
          “The team at MEEP did an outstanding job with the installation of our 132 KV Tower line. Their technical expertise
          and attention to detail ensured the project was completed on schedule, and the quality of work has been excellent.”
        </blockquote>
        <figcaption>Zurich Infra Structures, Pune</figcaption>
      </figure>
    </section>
  );
}
