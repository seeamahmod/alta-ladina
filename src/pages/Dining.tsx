import { Photo } from "../components/Photo";
import { Eyebrow, Note, TextLink } from "../components/ui";
import { menu, tableTimes } from "../data/menu";

export const Dining = () => (
  <>
    <section className="wrap grid items-center gap-10 pt-28 pb-18 lg:grid-cols-[1fr_1fr] lg:gap-20 lg:pt-33 lg:pb-30">
      <div className="flex flex-col gap-6">
        <Eyebrow>Dining</Eyebrow>
        <h1 data-split className="t-hero">
          Sit down, we are nearly ready.
        </h1>
        <p className="max-w-[420px] text-lg text-stone">Ladin cooking is farm cooking: barley, spinach, rye, a little smoke. We buy most of it from farms you can see from the balcony.</p>
      </div>
      <div className="relative aspect-[4/4.4] overflow-hidden rounded-[28px] lg:aspect-auto lg:h-[min(760px,calc(100svh-150px))] lg:rounded-[32px]">
        <Photo priority name="stube-table" alt="Long wooden table laid for dinner with linen, pine and candles in a panelled room" sizes="(min-width: 1024px) 620px, 100vw" className="object-[50%_70%]" />
      </div>
    </section>

    <section aria-labelledby="menu" className="bg-white">
      <div className="wrap section-y flex flex-col items-center gap-12 lg:gap-16">
        <div className="flex flex-col items-center gap-5 text-center">
          <Eyebrow>A menu from last week</Eyebrow>
          <h2 id="menu" data-split className="t-h2">
            Five courses, one table.
          </h2>
        </div>
        <ol className="flex w-full max-w-[860px] flex-col">
          {menu.map((m) => (
            <li key={m.course} data-reveal className="grid items-baseline gap-x-8 gap-y-1 border-t border-line py-7 last:border-b sm:grid-cols-[90px_1fr] lg:py-8">
              <span className="t-small font-medium text-ember">{m.course}</span>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-[1.75rem] leading-[1.12] font-medium tracking-[-0.03em] lg:text-[2.25rem]">{m.dish}</h3>
                <p className="max-w-[520px] text-stone">{m.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <Note>A sample menu. Half board is part of every package and can be added to a room at the lodge.</Note>
      </div>
    </section>

    <section aria-labelledby="times" className="wrap section-y flex flex-col gap-10 lg:gap-14">
      <h2 id="times" data-split className="t-h2 max-w-[640px]">
        The day, measured in food.
      </h2>
      <ol data-stagger className="grid gap-3 md:grid-cols-2 lg:grid-cols-5 lg:gap-4">
        {tableTimes.map((t) => (
          <li key={t.time} className="flex flex-col gap-6 rounded-[24px] bg-white p-6 last:md:col-span-2 last:lg:col-span-1">
            <span className="font-display text-[2rem] leading-[1.12] font-medium tracking-[-0.04em] text-clay">{t.time}</span>
            <div className="flex flex-col gap-2">
              <h3 className="t-label">{t.title}</h3>
              <p className="text-stone">{t.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>

    <section aria-labelledby="hill" className="px-2 pb-2 md:px-4 md:pb-4">
      <div className="grid overflow-hidden rounded-[24px] bg-ink text-white md:rounded-[32px] lg:grid-cols-2">
        <div className="relative min-h-[320px] lg:min-h-[520px]" data-zoom>
          <Photo name="hut-lunch" alt="Dumplings, polenta with stew and strudel on a sunny hut terrace" sizes="(min-width: 1024px) 60vw, 130vw" />
        </div>
        <div className="flex flex-col items-start justify-center gap-6 p-6 sm:p-10 lg:p-20">
          <h2 id="hill" data-split className="t-h2">
            And at lunch, the hill cooks.
          </h2>
          <p className="max-w-[440px] text-white/75">Rifugio Comici sits at 2,153 metres right below the Sassolungo, near the pistes above Plan de Gralba. Ask us at breakfast and we help you find a table there, or somewhere quieter.</p>
          <TextLink to="/sella-ronda">Huts along the loop</TextLink>
        </div>
      </div>
    </section>
  </>
);
