import { useEffect, useRef } from "react";
import { stops, type Direction } from "../data/loop";
import { loopPath, shareAt } from "../lib/loop-path";
import { gsap, prefersReducedMotion } from "../lib/motion";

type Props = { direction: Direction; active: string; onPick: (id: string) => void };

/** Rock walls of the Sella in the middle of the loop, drawn as soft ridges */
const ridges = ["M250 232c22-26 40-14 58-34s44-22 62 0 26 10 44 34 14 52-6 70-44 34-74 30-70-6-84-34-16-46 0-66Z", "M278 244c14-16 30-8 44-20s30-12 42 4 20 10 30 26 6 34-8 44-32 20-50 16-46-4-54-22-12-34-4-48Z", "M306 256c10-8 20-4 28-10s20-4 26 6 12 8 16 16-2 20-10 24-22 8-34 6-26-4-30-14-4-20 4-28Z"];

/** Our own drawing of the Sella Ronda. North is up, distances are not to scale. */
export function LoopMap({ direction, active, onPick }: Props) {
  const line = useRef<SVGPathElement>(null);
  const dot = useRef<SVGGElement>(null);
  const place = useRef({ at: 0 });
  const colour = direction === "orange" ? "stroke-clay" : "stroke-moss";

  useEffect(() => {
    const path = line.current!;
    const length = path.getTotalLength();
    const stop = stops.find((s) => s.id === active)!;
    const home = active === "home";
    // Share of the way in the chosen direction. Home is a full round.
    const clockwise = home || active === "selva" ? 0 : shareAt(path, stop.x, stop.y);
    const share = home ? 1 : active === "selva" ? 0 : direction === "orange" ? clockwise : 1 - clockwise;
    const draw = () => {
      const { at } = place.current;
      const p = path.getPointAtLength(length * (direction === "orange" ? at : 1 - at));
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${(direction === "orange" ? 1 : -1) * length * (1 - at)}`;
      dot.current!.style.transform = `translate(${p.x}px, ${p.y}px)`;
    };
    if (prefersReducedMotion()) {
      place.current.at = share;
      draw();
      return;
    }
    const tween = gsap.to(place.current, { at: share, duration: 1.1, ease: "power2.inOut", onUpdate: draw });
    return () => {
      tween.kill();
    };
  }, [direction, active]);

  return (
    <svg viewBox="24 40 600 436" className="block h-full w-full" role="group" aria-label={`Drawing of the Sella Ronda, ${direction} direction`}>
      <g transform="translate(6 40) scale(0.82)" className="fill-none stroke-ink/16" strokeWidth={1.8} strokeLinejoin="round">
        {ridges.map((d) => (
          <path key={d.slice(0, 12)} d={d} />
        ))}
      </g>
      <text x="282" y="276" textAnchor="middle" className="fill-stone text-[18px] lg:text-[15px] font-medium">
        Sella
      </text>
      <path d={loopPath} fill="none" strokeWidth={14} className="stroke-sand" />
      <path ref={line} d={loopPath} fill="none" strokeWidth={5} strokeLinecap="round" className={colour} style={{ strokeDasharray: 1e4, strokeDashoffset: 1e4 }} />
      {stops.map((s) => {
        const on = s.id === active;
        return (
          <g key={s.id} role="button" tabIndex={0} aria-label={`${s.name}${s.altitude ? `, ${s.altitude}` : ""}`} aria-pressed={on} onClick={() => onPick(s.id)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onPick(s.id))} className="cursor-pointer outline-offset-4">
            <circle cx={s.x} cy={s.y} r={26} fill="transparent" />
            <circle cx={s.x} cy={s.y} r={s.kind === "pass" ? 9 : 7} className={`transition-colors duration-300 ${s.kind === "pass" ? "stroke-white" : "stroke-ink"} ${s.kind === "pass" ? "fill-ink" : "fill-white"}`} strokeWidth={3} />
            <text x={s.x + s.dx} y={s.y + s.dy} textAnchor={s.label} className={`text-[23px] lg:text-[19px] font-medium transition-colors duration-300 ${on ? "fill-ember" : "fill-ink"}`}>
              {s.name}
            </text>
          </g>
        );
      })}
      <g ref={dot} style={{ transform: `translate(${stops[0].x}px, ${stops[0].y}px)` }} className="pointer-events-none">
        <circle r={20} className={direction === "orange" ? "fill-clay/20" : "fill-moss/20"} />
        <circle r={10} strokeWidth={4} className={`stroke-white ${direction === "orange" ? "fill-clay" : "fill-moss"}`} />
      </g>
    </svg>
  );
}
