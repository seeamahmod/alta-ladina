import { Eyebrow } from "../components/ui";
import { stats } from "../data/home";

export const Intro = () => (
  <section data-section="02" aria-labelledby="about">
    <div className="wrap section-y flex flex-col items-center gap-14 lg:gap-24">
      <div className="flex max-w-[960px] flex-col items-center gap-7 text-center">
        <Eyebrow>About the lodge</Eyebrow>
        <h2 id="about" data-split className="t-statement lg:text-wrap">
          Four generations of the Demetz family. One lodge below the Sella. A gondola 180 metres from the door.
        </h2>
      </div>
      <ul data-stagger className="grid w-full grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
        {stats.map((s, i) => (
          <li key={s.label} className="flex flex-col gap-8 rounded-[24px] bg-white p-5 sm:px-7 sm:pt-6 sm:pb-7 lg:gap-10">
            <span aria-hidden="true" className="t-small font-medium text-clay">
              0{i + 1}
            </span>
            <p className="flex flex-col gap-1.5">
              <span data-count className="font-display text-[clamp(1.875rem,3.52vw,3rem)] leading-[1.12] font-medium tracking-[-0.04em] whitespace-nowrap">
                {s.value}
              </span>
              <span className="text-stone">{s.label}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
