import { Accordion } from "../components/Accordion";
import { Button, Eyebrow } from "../components/ui";
import { homeFaq } from "../data/faq";

export const Questions = () => (
  <section data-section="10" aria-labelledby="faq">
    <div className="wrap section-y grid items-start gap-10 lg:grid-cols-[400px_1fr] lg:gap-14 desk:gap-24">
      <div className="flex flex-col items-start gap-6 lg:sticky lg:top-30">
        <Eyebrow>FAQ</Eyebrow>
        <h2 id="faq" data-split className="t-h2 max-w-[400px] lg:text-wrap">
          Before you book.
        </h2>
        <p className="max-w-[340px] text-stone">Still unsure? The family answers every email the same day.</p>
        <Button to="/contact">Email the lodge</Button>
      </div>
      <Accordion items={homeFaq} />
    </div>
  </section>
);
