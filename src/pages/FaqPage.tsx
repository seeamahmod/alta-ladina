import { Accordion } from "../components/Accordion";
import { Button, Eyebrow } from "../components/ui";
import { faqGroups } from "../data/faq";

export const FaqPage = () => (
  <section className="wrap grid items-start gap-12 pt-28 pb-18 lg:grid-cols-[400px_1fr] lg:gap-14 lg:pt-41 lg:pb-30 desk:gap-24">
    <div className="flex flex-col items-start gap-6 lg:sticky lg:top-30">
      <Eyebrow>FAQ</Eyebrow>
      <h1 data-split className="t-h2">
        Good questions, short answers.
      </h1>
      <nav aria-label="Topics" className="flex flex-wrap gap-2 lg:flex-col lg:items-start lg:gap-0">
        {faqGroups.map((g) => (
          <a key={g.id} href={`#${g.id}`} className="t-small flex min-h-11 items-center rounded-full bg-white px-[18px] font-medium lg:bg-transparent lg:px-0 lg:text-base">
            <span className="link-line">{g.title}</span>
          </a>
        ))}
      </nav>
      <Button to="/contact">Email the lodge</Button>
    </div>
    <div className="flex flex-col gap-12 lg:gap-16">
      {faqGroups.map((g, i) => (
        <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="flex flex-col gap-6">
          <h2 id={`${g.id}-title`} className="t-title">
            {g.title}
          </h2>
          <Accordion items={g.items} startOpen={i === 0 ? 0 : -1} />
        </section>
      ))}
    </div>
  </section>
);
