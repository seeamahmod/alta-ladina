import { useCallback, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "./motion";

/** A row of cards that swipes sideways, with the state its two buttons need. `key` changes when the cards do. */
export function useRail(key = "") {
  const ref = useRef<HTMLUListElement>(null);
  const [ends, setEnds] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const room = el.scrollWidth - el.clientWidth;
    const start = el.scrollLeft < 8;
    const end = el.scrollLeft > room - 8;
    setEnds((was) => (was.start === start && was.end === end ? was : { start, end }));
  }, []);

  useEffect(() => {
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(ref.current!);
    return () => watch.disconnect();
  }, [measure, key]);

  /** Moves by as many whole cards as are in view, at least one. */
  const go = (by: 1 | -1) => {
    const el = ref.current!;
    const [first, second] = Array.from(el.children) as HTMLElement[];
    if (!second) return;
    const step = second.offsetLeft - first.offsetLeft;
    const inView = Math.max(1, Math.floor((el.clientWidth + 24) / step));
    const at = Math.round(el.scrollLeft / step);
    el.scrollTo({ left: (at + by * inView) * step, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return { ref, ends, go, onScroll: measure };
}

export type Rail = ReturnType<typeof useRail>;
