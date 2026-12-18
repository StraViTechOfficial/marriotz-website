import { Button, Tag } from "@/components/ui/ui";
import { Faq } from "@/components/forms/Faq";
import { ProposalForm } from "@/components/forms/ProposalForm";
import { FAQS } from "@/content/m/faqs";
import s from "./FaqProposal.module.css";

// Adler home, section 10: FAQ card on the left, proposal-request form card (amber top rule) on the right.
export function FaqProposal() {
  return (
    <section className="section section-tint" data-wire="enquiry">
      <div className={`wrap ${s.grid}`}>
        <div className={s.card}>
          <Tag both={false}>Technical FAQs</Tag>
          <h2 className={s.h2}>Frequently Asked <span className="accent">Questions</span></h2>
          <p className={s.lead}>Essential information for project engineers, procurement teams and plant managers.</p>
          <div className={s.faq}><Faq items={FAQS} group="home-faq" /></div>
          <div className={s.cta}><Button href="/contact">Have Specific Requirements? Contact Us →</Button></div>
        </div>

        <div className={`${s.card} ${s.form}`} id="proposal">
          <Tag both={false}>Technical proposal request</Tag>
          <h2 className={s.h2}>Have an Electrical Project <span className="accent">in the Pipeline?</span></h2>
          <p className={s.lead}>
            Share your BOQ, drawings or project requirements. Our engineering team will review them and get back to you within 1–2 working days.
          </p>
          <ProposalForm className={s.formBody} />
        </div>
      </div>
    </section>
  );
}
