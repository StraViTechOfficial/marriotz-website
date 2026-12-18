import { TESTIMONIALS } from "@/content/m/testimonials";
import { projectBySlug } from "@/content/m/projects";
import { photos } from "@/content/photos";
import { References, type Ref } from "./References";
import sh from "./shared.module.css";

// Home 8. Client references: six clients' own words from marriotz.com, each shown with the work it is about.
// Left: heading and the six clients as a selector. Right: the chosen quote over its project photo, the project and
// its page. Sai Electricals and YM Motors have no matching project: they show a photo of the same kind of work,
// captioned as such, with no project link. Phone: one client at a time with previous/next. No JS: all six listed.
const SIMILAR: Record<string, { photo: string; caption: string }> = {
  "Sai Electricals": { photo: photos.khedYard.src, caption: "33 kV yard, Khed" },
  "YM Motors Pvt. Ltd.": { photo: photos.cableTrench.src, caption: "HT cables in trench, Iljin" },
};

// Which of the project's photos to show: a site photo that matches what the quote talks about (not a catalogue cutout)
const PHOTO: Record<string, number> = { "nipro-shirwal": 1, "ajutech-rajgurunagar": 2, "stani-enterprises": 1, "bramha-multicon": 2 };

const REFS: Ref[] = TESTIMONIALS.map(({ project, ...t }) => {
  const p = project ? projectBySlug(project) : undefined;
  if (p) return { ...t, photo: p.photos[PHOTO[p.slug] ?? 0] ?? p.photos[0], project: { slug: p.slug, title: p.title, place: p.place } };
  const s = SIMILAR[t.client];
  return { ...t, photo: s.photo, similar: s.caption };
});

export function Testimonials() {
  return (
    <section className={`${sh.black} ${sh.pad} ${sh.onBlack}`} aria-labelledby="t-title">
      <div className="wrap">
        <References refs={REFS}>
          <h2 id="t-title" className={sh.h2}>What clients say about the work</h2>
        </References>
      </div>
    </section>
  );
}
