import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Photo } from "../components/Photo";
import { Button } from "../components/ui";
import { heroTags } from "../data/home";
import { gsap, prefersReducedMotion } from "../lib/motion";

export function Hero() {
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-photo]", { scale: 1.1, duration: 2.2 });
      // The photo scrolls slower than the card. The headline stays with the card.
      gsap.to("[data-hero-photo]", {
        y: () => (card.current?.offsetHeight ?? 0) * 0.4,
        ease: "none",
        scrollTrigger: { trigger: card.current, start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true },
      });
      gsap.to(card.current, { scale: 0.96, ease: "none", scrollTrigger: { trigger: card.current, start: "bottom 70%", end: "bottom top", scrub: true } });
    }, card);
    return () => ctx.revert();
  }, []);

  return (
    <section data-section="01" aria-labelledby="hero" className="pt-18 pb-2 md:pb-4 lg:pt-25">
      <div ref={card} className="inset-card flex min-h-[calc(100svh-88px)] flex-col justify-between gap-24 px-5 py-6 text-white md:px-8 lg:min-h-[max(640px,min(max(812px,42vw),calc(100svh-116px)))] lg:px-6 lg:py-8 desk:px-0">
        <div data-hero-photo className="absolute inset-0">
          <Photo name="hero" priority alt="Dark larch lodge with lit windows in deep snow, the Sassolungo and Selva church behind it" sizes="100vw" className="object-[78%_50%] md:max-lg:object-[92%_50%] lg:object-[50%_25%]" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(23_21_26/.25),rgb(23_21_26/.1)_25%,rgb(23_21_26/.62)_60%)] lg:bg-[linear-gradient(180deg,rgb(23_21_26/.2),rgb(23_21_26/0)_45%,rgb(23_21_26/.6))]" />

        <div className="relative mx-auto flex w-full max-w-[1320px] items-start justify-between gap-6">
          <ul className="flex flex-wrap gap-2">
            {heroTags.map((t) => (
              <li key={t} className="t-small flex rounded-[19px] border border-white/30 bg-white/16 px-3.5 py-2 font-medium backdrop-blur-[10px]">
                {t}
              </li>
            ))}
          </ul>
          <p className="t-small hidden font-medium whitespace-nowrap sm:block">Est. 1931 · 1,563 m</p>
        </div>

        <div className="relative mx-auto flex w-full max-w-[1320px] flex-col justify-between gap-8 lg:flex-row lg:items-end lg:gap-10">
          <div className="flex max-w-[880px] flex-col gap-4 lg:gap-5">
            <p className="leading-[1.4] font-medium text-white/85">Ski lodge in Selva di Val Gardena, Dolomites</p>
            <h1 id="hero" data-split className="t-hero -ml-0.5 max-w-[8.6em] lg:text-wrap">
              Ski the Sella Ronda from our door.
            </h1>
          </div>
          <div data-reveal data-delay="0.35" className="flex w-full flex-col items-start gap-3.5 rounded-[24px] bg-white p-5 text-ink sm:max-w-[320px] lg:shrink-0">
            <p className="t-small flex w-full justify-between gap-3 font-medium text-stone">
              Winter 2026 / 27 <span className="text-moss">• 12 lifts open</span>
            </p>
            <h2 className="t-title lg:text-wrap">
              <Link to="/rooms/larch-suite">Larch suites from €390{"\u00a0"}a{"\u00a0"}night</Link>
            </h2>
            <p className="text-sm text-stone">Breakfast, sauna and ski room included</p>
            <Button to="/book">Check availability</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
