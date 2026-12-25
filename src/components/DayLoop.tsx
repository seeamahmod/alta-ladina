import { useImperativeHandle, useLayoutEffect, useRef, useState, type Ref } from "react";
import { day } from "../data/home";
import { framePath } from "../lib/loop-path";

export type LoopHandle = { to: (progress: number) => void };

const stroke = { fill: "none", strokeWidth: 2, strokeLinecap: "round" as const };

/** The dot and the drawn part of a closed line, moved by `to(0..1)` */
function useLine(ref: Ref<LoopHandle>, map: (p: number) => number) {
  const line = useRef<SVGPathElement>(null);
  const dot = useRef<SVGGElement>(null);
  useImperativeHandle(ref, () => ({
    to(progress) {
      const path = line.current;
      if (!path || !dot.current) return;
      const length = path.getTotalLength();
      const at = length * Math.min(1, Math.max(0, map(progress)));
      const p = path.getPointAtLength(at);
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length - at}`;
      dot.current.style.transform = `translate(${p.x}px, ${p.y}px)`;
    },
  }));
  return { line, dot };
}

const Skier = ({ ref, r = 7 }: { ref: Ref<SVGGElement>; r?: number }) => (
  <g ref={ref}>
    <circle r={r * 2.1} className="fill-clay/20" />
    <circle r={r} className="fill-clay stroke-white" strokeWidth={r / 2.6} />
  </g>
);

/**
 * Desktop: the loop runs around the four day cards. It starts at Selva, top left, passes under
 * one card per pass and comes home along the top.
 */
export function DayLoop({ ref, step }: { ref: Ref<LoopHandle>; step: number }) {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setSize({ w: el.offsetWidth, h: el.offsetHeight });
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  const { w, h } = size;
  // Shares of the line: the way down, the four passes along the bottom, then up and back home.
  const total = 2 * (w + h) || 1;
  const down = h / total;
  const across = down + w / total;
  const { line, dot } = useLine(ref, (p) => (p < 0.1 ? (p / 0.1) * down : p < 0.78 ? down + ((p - 0.1) / 0.68) * (across - down) : across + ((p - 0.78) / 0.22) * (1 - across)));

  return (
    <div ref={box} aria-hidden="true" className="day-loop hidden lg:block">
      {w > 0 && (
        <svg width={w} height={h} className="absolute inset-0 overflow-visible">
          <defs>
            <linearGradient id="day-light" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#8fa9cc" />
              <stop offset="0.45" stopColor="#d9b48c" />
              <stop offset="1" stopColor="#b9735e" />
            </linearGradient>
          </defs>
          <path d={framePath(w, h, 44)} {...stroke} strokeWidth={1.5} className="stroke-line" strokeDasharray="2 7" />
          <path ref={line} d={framePath(w, h, 44)} {...stroke} strokeWidth={2.5} stroke="url(#day-light)" style={{ strokeDasharray: 1e5, strokeDashoffset: 1e5 }} />
          <Skier ref={dot} />
        </svg>
      )}
      <ul className="t-small absolute inset-x-0 top-full grid grid-cols-4 gap-6 px-[var(--out)] pt-4 font-medium">
        {day.map((d, i) => (
          <li key={d.pass} className={`transition-colors duration-500 ${step >= i ? "text-ink" : "text-stone/50"}`}>
            {d.pass}
          </li>
        ))}
      </ul>
    </div>
  );
}

const small = "M16 14C6 22 4 36 10 46S34 63 62 64 104 54 106 40 106 12 84 9 30 4 16 14Z";

/** Phone and tablet: the same loop as a small drawing next to the arrows */
export function DayLoopSmall({ ref }: { ref: Ref<LoopHandle> }) {
  const { line, dot } = useLine(ref, (p) => p);
  return (
    <svg aria-hidden="true" viewBox="0 0 116 74" width="116" height="74" className="overflow-visible lg:hidden">
      <path d={small} {...stroke} strokeWidth={1.5} className="stroke-line" />
      <path ref={line} d={small} {...stroke} strokeWidth={2.5} className="stroke-clay" style={{ strokeDasharray: 1e4, strokeDashoffset: 1e4 }} />
      <Skier ref={dot} r={5} />
    </svg>
  );
}
