import { stops } from "../data/loop";

/** Smooth closed curve through the points of the map (Catmull-Rom turned into Bezier curves). */
export function closedCurve(points: { x: number; y: number }[], tension = 0.85) {
  const n = points.length;
  const at = (i: number) => points[(i + n) % n];
  const f = (v: number) => v.toFixed(1);
  let d = `M${f(points[0].x)} ${f(points[0].y)}`;
  for (let i = 0; i < n; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const k = tension / 6;
    d += `C${f(p1.x + (p2.x - p0.x) * k)} ${f(p1.y + (p2.y - p0.y) * k)} ${f(p2.x - (p3.x - p1.x) * k)} ${f(p2.y - (p3.y - p1.y) * k)} ${f(p2.x)} ${f(p2.y)}`;
  }
  return `${d}Z`;
}

/** The Sella Ronda, clockwise from Selva */
export const loopPath = closedCurve(stops);

/** Rounded frame that starts at its top left corner and runs counterclockwise: down, along the bottom, up and home. */
export function framePath(w: number, h: number, r: number) {
  return `M0 ${r}V${h - r}Q0 ${h} ${r} ${h}H${w - r}Q${w} ${h} ${w} ${h - r}V${r}Q${w} 0 ${w - r} 0H${r}Q0 0 0 ${r}Z`;
}

/** How far along the path (0 to 1) the point nearest to x, y lies */
export function shareAt(path: SVGPathElement, x: number, y: number) {
  const length = path.getTotalLength();
  let best = 0;
  let distance = Infinity;
  for (let i = 0; i <= 300; i++) {
    const p = path.getPointAtLength((length * i) / 300);
    const d = (p.x - x) ** 2 + (p.y - y) ** 2;
    if (d < distance) {
      distance = d;
      best = i / 300;
    }
  }
  return best;
}
