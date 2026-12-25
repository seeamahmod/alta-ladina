import { Link } from "react-router-dom";
import { Chip, SectionHead } from "../components/ui";
import { steps } from "../data/home";

export const Steps = () => (
  <section data-section="07" aria-labelledby="steps">
    <div className="wrap section-y flex flex-col gap-10 lg:gap-12">
      <SectionHead id="steps" eyebrow="How it works" title="Three steps to first tracks." />
      <ol data-stagger="0.14" className="grid gap-4 md:grid-cols-3 lg:gap-6">
        {steps.map((s, i) => {
          const last = i === steps.length - 1;
          return (
            <li key={s.title} className={`group relative flex flex-col gap-10 rounded-[24px] px-6 pt-6 pb-7 lg:gap-12 lg:px-8 lg:pt-7 lg:pb-8 ${last ? "bg-ink text-white" : "bg-white"}`}>
              <div className="flex items-start justify-between">
                <span aria-hidden="true" className={`font-display text-[2.5rem] leading-[1.12] font-medium tracking-[-0.04em] ${last ? "" : "text-clay"}`}>
                  0{i + 1}
                </span>
                <Chip tone={last ? "veil" : "sand"}>{s.tag}</Chip>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="t-card">
                  <Link to={last ? "/getting-here" : "/book"} className="link-line before:absolute before:inset-0">
                    {s.title}
                  </Link>
                </h3>
                <p className={last ? "text-white/75" : "text-stone"}>{s.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  </section>
);
