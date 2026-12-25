import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { DayLoop, DayLoopSmall, type LoopHandle } from "../components/DayLoop";
import { ArrowLeftIcon, ArrowRightIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { Chip, SectionHead } from "../components/ui";
import { day } from "../data/home";
import { gsap, prefersReducedMotion, ScrollTrigger } from "../lib/motion";

/** Where on the way round (0 to 1) the skier passes the middle of each card */
const middle = (i: number) => 0.1 + 0.68 * ((i + 0.5) / day.length);
const pad = (n: number) => `0${n + 1}`;

export function Day() {
  const rail = useRef<HTMLUListElement>(null);
  const big = useRef<LoopHandle>(null);
  const small = useRef<LoopHandle>(null);
  const state = useRef({ p: 0 });
  const [step, setStep] = useState(0);
  const [animated, setAnimated] = useState(false);

  /** Moves the skier, the light on the photos and the counter together. */
  const show = useRef((_progress: number) => {});
  show.current = (p) => {
    big.current?.to(p);
    small.current?.to(p);
    rail.current?.querySelectorAll<HTMLElement>("[data-card]").forEach((card, i) => {
      const near = gsap.utils.clamp(0, 1, (p - middle(i) + 0.13) / 0.13);
      card.querySelector<HTMLElement>(".light-cold")!.style.opacity = `${(1 - near) * 0.55}`;
      card.querySelector<HTMLElement>(".light-rose")!.style.opacity = `${near * day[i].rose}`;
    });
    setStep(Math.max(0, day.filter((_, i) => p >= middle(i) - 0.04).length - 1));
  };

  const travel = (to: number) => gsap.to(state.current, { p: to, duration: 0.9, ease: "power2.out", overwrite: true, onUpdate: () => show.current(state.current.p) });

  useEffect(() => setAnimated(!prefersReducedMotion()), []);

  // Runs once the drawings are on the page.
  useEffect(() => {
    if (!animated) return;
    const media = gsap.matchMedia();
    media.add("(min-width: 1024px)", () => {
      const trigger = ScrollTrigger.create({ trigger: rail.current, start: "top 88%", end: "bottom 62%", onUpdate: (self) => travel(self.progress), onRefresh: (self) => travel(self.progress) });
      return () => trigger.kill();
    });
    media.add("(max-width: 1023px)", () => {
      show.current(middle(0));
    });
    return () => media.revert();
  }, [animated]);

  // Phone and tablet: swiping the cards moves the skier.
  const onRailScroll = () => {
    const el = rail.current!;
    const room = el.scrollWidth - el.clientWidth;
    if (room < 8) return;
    const share = el.scrollLeft / room;
    if (animated) show.current(share > 0.98 ? 1 : gsap.utils.interpolate(middle(0), middle(3), share));
    else setStep(Math.round(share * 3));
  };

  // It is a loop, so the arrows go round.
  const go = (by: number) => {
    const next = (step + by + day.length) % day.length;
    const el = rail.current!;
    if (el.scrollWidth - el.clientWidth > 8) {
      const card = el.children[next] as HTMLElement;
      el.scrollTo({ left: card.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft), behavior: animated ? "smooth" : "auto" });
    } else if (animated) travel(next === 3 ? 1 : middle(next));
    else setStep(next);
  };

  return (
    <section data-section="04" aria-labelledby="day" className="bg-white">
      <div className="wrap section-y flex flex-col gap-10 lg:gap-14">
        <SectionHead
          id="day"
          eyebrow="A day on the Sella Ronda"
          title="One loop. Four passes. Home for the sauna."
          aside={
            <div className="flex flex-col gap-6 lg:w-[340px]">
              <p className="max-w-[340px] text-stone">40 km of linked runs around the Sella massif. Our guides ride it with you on day one.</p>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <p aria-live="polite" className="t-small w-[46px] font-medium whitespace-nowrap text-stone tabular-nums">
                    {pad(step)} / 04
                  </p>
                  <button type="button" aria-label="Previous stop" onClick={() => go(-1)} className="grid size-13 place-items-center rounded-full bg-sand transition-colors duration-300 hover:bg-line">
                    <ArrowLeftIcon size={20} />
                  </button>
                  <button type="button" aria-label="Next stop" onClick={() => go(1)} className="grid size-13 place-items-center rounded-full bg-ink text-white transition-colors duration-300 hover:bg-ember">
                    <ArrowRightIcon size={20} />
                  </button>
                </div>
                {animated && <DayLoopSmall ref={small} />}
              </div>
            </div>
          }
        />
        <div className="relative">
          {animated && <DayLoop ref={big} step={step} />}
          <ul ref={rail} onScroll={onRailScroll} className="card-rail lg:grid-cols-4">
            {day.map((d, i) => (
              <li key={d.title} data-card className="group relative flex w-[74vw] max-w-[312px] flex-col gap-4 lg:w-auto lg:max-w-none">
                <div data-zoom className="relative h-[360px] overflow-hidden rounded-[24px]">
                  <Photo name={d.photo} alt={d.alt} sizes="540px" />
                  <span className="light light-cold" />
                  <span className="light light-rose" />
                  <Chip className="absolute top-4 left-4">{d.time}</Chip>
                </div>
                <h3 className="t-item flex items-center gap-3">
                  <span className="t-small font-sans font-medium tracking-normal text-clay">{pad(i)}</span>
                  <Link to="/sella-ronda" className="link-line before:absolute before:inset-0 before:z-1">
                    {d.title}
                  </Link>
                </h3>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
