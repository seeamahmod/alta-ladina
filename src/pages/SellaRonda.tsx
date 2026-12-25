import { useEffect, useRef, useState } from "react";
import { DayPlanner } from "../components/DayPlanner";
import { LoopMap } from "../components/LoopMap";
import { Photo } from "../components/Photo";
import { Eyebrow, Switch, TextLink } from "../components/ui";
import { directions, stopsFor, type Direction } from "../data/loop";
import { ScrollTrigger } from "../lib/motion";

const facts = [
  { value: "44 km", label: "round the massif by the official count. Many maps say 40" },
  { value: "23 km", label: "of that on skis, the rest sitting on lifts" },
  { value: "6 hours", label: "for most people, with lift rides and pauses" },
  { value: "15:30", label: "is the latest time to cross the last pass" },
];

const tips = [
  { title: "Start before ten", text: "Earlier in the school holidays. The first hour decides whether lunch is relaxed." },
  { title: "Watch the wind", text: "In strong gusts single lifts close and the loop breaks. If one link is shut, ski half and come back." },
  { title: "Take the right pass", text: "You need the Dolomiti Superski pass. A pass for one valley does not cover the whole loop." },
  { title: "Know your level", text: "Mostly blue and red. The steepest part is around Arabba. Good technique matters less than steady legs." },
];

export function SellaRonda() {
  const [direction, setDirection] = useState<Direction>("orange");
  const [active, setActive] = useState("selva");
  const list = useRef<HTMLOListElement>(null);
  const info = directions[direction];
  const order = [...stopsFor(direction).map((s) => ({ key: s.id, stop: s })), { key: "home", stop: null }];

  // Scrolling the list moves the skier on the map.
  useEffect(() => {
    const items = Array.from(list.current!.children) as HTMLElement[];
    const triggers = items.map((el) => ScrollTrigger.create({ trigger: el, start: "top 62%", end: "bottom 62%", onToggle: (self) => self.isActive && setActive(el.dataset.stop!) }));
    return () => triggers.forEach((t) => t.kill());
  }, [direction]);

  const pick = (id: string) => {
    setActive(id);
    list.current?.querySelector(`[data-stop="${id}"]`)?.scrollIntoView({ block: "center", behavior: "smooth" });
  };

  return (
    <>
      <section className="wrap flex flex-col gap-10 pt-28 lg:gap-14 lg:pt-41">
        <div className="flex max-w-[920px] flex-col gap-5">
          <Eyebrow>The Sella Ronda</Eyebrow>
          <h1 data-split className="t-hero">
            One round mountain, all day long.
          </h1>
        </div>
        <ul data-stagger className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 lg:grid-cols-4">
          {facts.map((f) => (
            <li key={f.value} className="flex flex-col gap-2">
              <span className="font-display text-[2rem] leading-[1.12] font-medium tracking-[-0.04em] lg:text-[2.5rem]">{f.value}</span>
              <span className="max-w-[240px] text-stone">{f.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="loop" className="wrap section-y">
        <h2 id="loop" className="unseen">
          The loop, stop by stop
        </h2>
        <div className="grid gap-8 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <div className="sticky top-3 z-10 self-start lg:top-26">
            <div className="flex flex-col gap-2 rounded-[24px] bg-white p-3 shadow-[0_12px_40px_rgb(23_21_26/0.06)] lg:gap-6 lg:rounded-[32px] lg:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Switch label="Direction" options={(["orange", "green"] as const).map((d) => ({ value: d, label: directions[d].name }))} value={direction} onChange={(d) => { setDirection(d); setActive("selva"); }} />
                <p className="t-small pr-2 font-medium">{info.turn}</p>
              </div>
              <div className="h-[34svh] max-h-[360px] lg:h-auto lg:max-h-none">
                <LoopMap direction={direction} active={active} onPick={pick} />
              </div>
              <p className="t-small hidden text-stone lg:block">Our own drawing, for orientation only. On the mountain, follow the {direction} signs and the official piste map.</p>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <p key={direction} className="step-in t-item max-w-[460px] leading-[1.35] lg:min-h-28">
              {info.intro}
            </p>
            <ol ref={list} key={`${direction}-list`} className="flex flex-col">
              {order.map(({ key, stop }) => {
                const on = active === key;
                return (
                  <li key={key} data-stop={key} className={`relative border-l-2 py-7 pl-7 transition-colors duration-500 last:border-transparent lg:py-9 ${on ? "border-clay" : "border-line"}`}>
                    <span aria-hidden="true" className={`absolute top-9 -left-[9px] size-4 rounded-full border-4 border-snow transition-colors duration-500 lg:top-11 ${on ? "bg-clay" : "bg-stone/40"}`} />
                    <h3 className="t-title flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      {stop ? stop.name : "Home"}
                      {stop?.altitude && <span className="font-sans text-base tracking-normal text-stone">{stop.altitude}</span>}
                    </h3>
                    {stop?.ladin && <p className="t-small pt-1 font-medium text-ember">In Ladin: {stop.ladin}</p>}
                    <p className="max-w-[440px] pt-3 text-stone">{stop ? stop.text[direction] : "Boots on the warmer, a towel over your arm. The sauna is open until 21:00."}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      <section id="planner" aria-labelledby="planner-title" className="bg-white">
        <div className="wrap section-y flex flex-col gap-10 lg:gap-14">
          <div className="flex max-w-[760px] flex-col gap-5">
            <Eyebrow>Day planner</Eyebrow>
            <h2 id="planner-title" data-split className="t-h2">
              Will you make the last lift?
            </h2>
            <p className="max-w-[520px] text-stone">Tell us when you start and how you ski. We work out when you reach each pass.</p>
          </div>
          <DayPlanner />
        </div>
      </section>

      <section aria-labelledby="tips" className="wrap section-y grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div data-parallax-img="0.92" className="relative min-h-[360px] overflow-hidden rounded-[24px] lg:rounded-[32px]">
          <Photo name="pair" alt="Two skiers in red and blue jackets carving down a sunny piste" sizes="(min-width: 1024px) 700px, 130vw" className="object-[62%_50%]" />
        </div>
        <div className="flex flex-col gap-8 lg:py-8">
          <h2 id="tips" data-split className="t-h2">
            Four things we say at breakfast.
          </h2>
          <ul data-stagger className="flex flex-col">
            {tips.map((t) => (
              <li key={t.title} className="flex flex-col gap-1.5 border-t border-line py-5">
                <h3 className="t-label">{t.title}</h3>
                <p className="max-w-[480px] text-stone">{t.text}</p>
              </li>
            ))}
          </ul>
          <TextLink to="/journal/which-way-round-the-sella-ronda" className="self-start">
            Orange or green? The longer answer
          </TextLink>
        </div>
      </section>
    </>
  );
}
