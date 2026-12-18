import { Tag } from "@/components/ui/ui";
import { ProposalForm } from "@/components/forms/ProposalForm";
import s from "./Contact.module.css";

/** Adler's proposal band: pale ground, one wide white card with an amber top rule, tag, heading and the form. */
export function ProposalSection() {
  return (
    <section className={s.formBand} id="proposal">
      <div className={`wrap ${s.formWrap}`}>
        <div className={s.formCard}>
          <span className={s.glow} aria-hidden="true" />
          <div className={s.formInner}>
            <div className={s.formHead}>
              <Tag both={false}>Technical Proposal Request</Tag>
              <h2 className={s.formTitle}>Have an Electrical Project <span className="accent">in the Pipeline?</span></h2>
              <p className={s.formLead}>
                Share your BOQ, drawings or project requirements. Our engineering team will review them and get back to you within 1–2 working days.
              </p>
            </div>
            <ProposalForm />
          </div>
        </div>
      </div>
    </section>
  );
}
