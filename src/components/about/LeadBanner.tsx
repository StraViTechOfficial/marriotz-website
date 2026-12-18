import Image from "next/image";
import ui from "@/components/ui/ui.module.css";
import s from "./LeadBanner.module.css";

/** PageBanner with a sentence-case paragraph under the title, as Adler's Quality and Clients banners. */
export function LeadBanner({ title, sub, image, tall }: { title: string; sub: string; image: string; tall?: boolean }) {
  return (
    <section className={`${ui.banner} ${tall ? s.tall : ""}`}>
      <Image src={image} alt="" fill priority sizes="100vw" />
      <div className={`wrap ${ui.bannerInner}`}>
        <h1 className={`${ui.bannerTitle} ${s.title}`}>{title}<span>.</span></h1>
        <p className={s.sub}>{sub}</p>
      </div>
    </section>
  );
}
