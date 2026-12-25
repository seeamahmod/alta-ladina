import type { LegalPage } from "../data/legal";
import { Eyebrow } from "../components/ui";

export const Legal = ({ page }: { page: LegalPage }) => (
  <section className="wrap grid gap-10 pt-28 pb-18 lg:grid-cols-[5fr_7fr] lg:gap-20 lg:pt-41 lg:pb-30">
    <div className="flex flex-col gap-6 lg:sticky lg:top-30 lg:self-start">
      <Eyebrow>Good to know</Eyebrow>
      <h1 data-split className="t-hero">
        {page.title}
      </h1>
      <p className="max-w-[380px] text-lg text-stone">{page.intro}</p>
    </div>
    <div className="flex flex-col gap-3">
      {page.sections.map((s) => (
        <section key={s.title} className="flex flex-col gap-3 rounded-[24px] bg-white p-6 lg:p-9">
          <h2 className="t-item">{s.title}</h2>
          {s.text.map((t) => (
            <p key={t} className="max-w-[620px] text-stone">
              {t}
            </p>
          ))}
        </section>
      ))}
    </div>
  </section>
);
