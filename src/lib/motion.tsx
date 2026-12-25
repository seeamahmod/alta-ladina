import { createContext, useContext, useEffect, useLayoutEffect, useState, type ReactNode, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.defaults({ ease: "expo.out", duration: 1.2 });

export { gsap, ScrollTrigger };

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ */
/* Smooth scroll: Lenis driven by the GSAP ticker so ScrollTrigger and  */
/* the scroll position never drift apart.                              */
/* ------------------------------------------------------------------ */

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    document.documentElement.classList.add("fx", "fx-ready");
    const instance = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/* ------------------------------------------------------------------ */
/* Scroll effects set with data attributes                             */
/*                                                                     */
/*  data-parallax-img="0.9"   photo drifts inside its frame            */
/*  data-zoom="1.14"          photo settles from a slight zoom         */
/*  data-split                masked line reveal on enter              */
/*  data-reveal               fade and rise on enter (data-delay in s) */
/*  data-stagger              children reveal one after another        */
/*  data-count                number counts up from 0                  */
/*  data-line                 divider draws left to right              */
/*  data-thaw                 cold morning tint lifts off a photo      */
/* ------------------------------------------------------------------ */

const num = (v: string | undefined, d: number) => (v && !Number.isNaN(parseFloat(v)) ? parseFloat(v) : d);
const each = (root: HTMLElement, selector: string, run: (el: HTMLElement) => void) => root.querySelectorAll<HTMLElement>(selector).forEach(run);

function setupPhotos(root: HTMLElement) {
  each(root, "[data-parallax-img]", (frame) => {
    const img = frame.querySelector("img");
    if (!img) return;
    const travel = () => Math.round((1 - num(frame.dataset.parallaxImg, 0.9)) * frame.offsetHeight * 0.5);
    const fit = () => gsap.set(img, { top: -travel(), height: frame.offsetHeight + travel() * 2 });
    fit();
    // A photo at the very top of the page starts at rest, so its first frame matches the design.
    const first = frame.hasAttribute("data-first");
    gsap.fromTo(
      img,
      { y: () => (first ? 0 : -travel()) },
      {
        y: travel,
        ease: "none",
        scrollTrigger: { trigger: frame, start: first ? "top top+=100" : "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true, onRefreshInit: fit },
      },
    );
  });

  each(root, "[data-zoom]", (frame) => {
    const img = frame.querySelector("img");
    if (!img) return;
    gsap.fromTo(
      img,
      { scale: num(frame.dataset.zoom, 1.14) },
      { scale: 1, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "center 45%", scrub: true } },
    );
  });

  each(root, "[data-thaw]", (el) => {
    gsap.fromTo(el, { opacity: 1 }, { opacity: 0, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "center 50%", scrub: true } });
  });
}

function setupSplits(root: HTMLElement) {
  each(root, "[data-split]", (el) => {
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { visibility: "visible" });
        return gsap.from(self.lines, {
          yPercent: 115,
          duration: 1.2,
          stagger: 0.1,
          delay: num(el.dataset.delay, 0),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      },
    });
  });
}

function setupReveals(root: HTMLElement) {
  each(root, "[data-reveal]", (el) => {
    gsap.from(el, {
      y: 36,
      opacity: 0,
      delay: num(el.dataset.delay, 0),
      clearProps: "transform,opacity",
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
    });
  });

  each(root, "[data-stagger]", (el) => {
    // A sideways rail clips anything pushed below it, so rails slide in from the side.
    const rail = /auto|scroll/.test(getComputedStyle(el).overflowX);
    // Snapping would follow the shifted cards, so it waits until they have arrived.
    if (rail) el.style.scrollSnapType = "none";
    gsap.from(Array.from(el.children), {
      ...(rail ? { x: 56, onComplete: () => void (el.style.scrollSnapType = "") } : { y: 48 }),
      opacity: 0,
      stagger: num(el.dataset.stagger, 0.1),
      clearProps: "transform,opacity",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    });
  });

  each(root, "[data-line]", (el) => {
    gsap.from(el, { scaleX: 0, transformOrigin: "left center", duration: 1.4, scrollTrigger: { trigger: el, start: "top 94%", once: true } });
  });
}

function setupCounts(root: HTMLElement) {
  each(root, "[data-count]", (el) => {
    const text = el.textContent ?? "";
    const m = text.match(/^(\d[\d,.]*)(.*)$/);
    if (!m) return;
    const [, raw, unit] = m;
    const target = parseFloat(raw.replace(/,/g, ""));
    const decimals = raw.split(".")[1]?.length ?? 0;
    const show = (v: number) => `${v.toFixed(decimals).replace(/\B(?=(\d{3})+$)/g, decimals ? "" : ",")}${unit}`;
    const state = { v: 0 };
    gsap.to(state, {
      v: target,
      duration: 1.8,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
      onUpdate: () => {
        el.textContent = show(state.v);
      },
    });
  });
}

/** Wires every data-attribute effect inside `root`. Runs again when `key` changes (route). */
export function useScrollFx(rootRef: RefObject<HTMLElement | null>, key: string) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    let ctx: gsap.Context | null = null;
    let cancelled = false;

    // Split text needs the real font metrics.
    document.fonts.ready.then(() => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        setupPhotos(root);
        setupSplits(root);
        setupReveals(root);
        setupCounts(root);
      }, root);
      ScrollTrigger.refresh();
    });

    // The page height changes when a panel opens or a list is filtered.
    let timer = 0;
    let height = root.offsetHeight;
    const watch = new ResizeObserver(() => {
      if (root.offsetHeight === height) return;
      height = root.offsetHeight;
      clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    watch.observe(root);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      watch.disconnect();
      ctx?.revert();
    };
  }, [rootRef, key]);
}
