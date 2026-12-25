export type Direction = "orange" | "green";

export type Stop = {
  id: string;
  name: string;
  kind: "village" | "pass";
  /** Drawing position on a 640 x 500 map, north at the top */
  x: number;
  y: number;
  label: "start" | "middle" | "end";
  /** Label offset */
  dx: number;
  dy: number;
  altitude?: string;
  ladin?: string;
  text: Record<Direction, string>;
};

/** Clockwise order, starting at the lodge. The map is for orientation and is not to scale. */
export const stops: Stop[] = [
  {
    id: "selva", name: "Selva", kind: "village", x: 96, y: 112, label: "start", dx: -8, dy: -24, altitude: "1,563 m", ladin: "Sëlva",
    text: {
      orange: "Out of the door and up the Dantercepies lift. Your first turns are already on the far side of the valley.",
      green: "Out of the door and up from Ciampinoi, then across to Plan de Gralba while the pistes are still smooth.",
    },
  },
  {
    id: "gardena", name: "Passo Gardena", kind: "pass", x: 268, y: 92, label: "middle", dx: 0, dy: -20, altitude: "2,121 m", ladin: "Jëuf de Frea",
    text: {
      orange: "The first pass, still in morning shade. From here it is a long, friendly run down to Colfosco.",
      green: "The last pass of the day. Look back once, then ski all the way down to Selva and the sauna.",
    },
  },
  {
    id: "corvara", name: "Corvara", kind: "village", x: 520, y: 118, label: "end", dx: 22, dy: -24,
    text: {
      orange: "Through Colfosco to Corvara in Alta Badia, then the Boé lift towards the next pass.",
      green: "Down into Alta Badia, through Corvara and Colfosco, with the Sella wall on your left.",
    },
  },
  {
    id: "campolongo", name: "Passo Campolongo", kind: "pass", x: 556, y: 246, label: "end", dx: -20, dy: 5, altitude: "1,875 m",
    text: {
      orange: "The lowest of the four and the easiest to love. Wide slopes, lots of sun by late morning.",
      green: "The lowest of the four. Wide slopes in the afternoon sun on the way to Corvara.",
    },
  },
  {
    id: "arabba", name: "Arabba", kind: "village", x: 540, y: 372, label: "end", dx: -20, dy: 0,
    text: {
      orange: "Halfway, and the steepest corner of the loop. A good place for lunch before the big Portavescovo lifts.",
      green: "Halfway, down from Portavescovo on the steeper runs of the loop. Stop here for lunch.",
    },
  },
  {
    id: "pordoi", name: "Passo Pordoi", kind: "pass", x: 344, y: 420, label: "middle", dx: 0, dy: 34, altitude: "2,239 m",
    text: {
      orange: "The highest pass on the loop. The Marmolada and its glacier stand to the south on a clear day.",
      green: "The highest pass on the loop, with a view south to the Marmolada and its glacier.",
    },
  },
  {
    id: "sella", name: "Passo Sella", kind: "pass", x: 140, y: 342, label: "start", dx: 20, dy: 4, altitude: "2,218 m", ladin: "Jëuf de Sela",
    text: {
      orange: "The last pass. Once you are over it, the long run down past Plan de Gralba takes you home.",
      green: "The first pass, right below the Sassolungo. Rifugio Comici is close by, above Plan de Gralba.",
    },
  },
];

export const directions: Record<Direction, { name: string; turn: string; intro: string; first: string }> = {
  orange: { name: "Orange", turn: "Clockwise", intro: "Follow the orange signs. From Selva you go over Passo Gardena first and come home past Plan de Gralba.", first: "Dantercepies" },
  green: { name: "Green", turn: "Counterclockwise", intro: "Follow the green signs. From Selva you go over Passo Sella first. Many people find this way slightly easier.", first: "Ciampinoi" },
};

export const stopsFor = (d: Direction) => (d === "orange" ? stops : [stops[0], ...stops.slice(1).reverse()]);

/** Rough share of the day it takes to reach each pass from Selva, pauses included. Our own estimate, used by the planner. */
const share: Record<Direction, Record<string, number>> = {
  orange: { gardena: 0.13, campolongo: 0.38, pordoi: 0.66, sella: 0.84 },
  green: { sella: 0.2, pordoi: 0.38, campolongo: 0.66, gardena: 0.88 },
};

export type Pace = "easy" | "steady" | "quick";
export const paceMinutes: Record<Pace, number> = { easy: 360, steady: 300, quick: 240 };

/** The official advice: be over the last pass by 15:30. */
export const LAST_PASS = 15 * 60 + 30;

export function planDay(start: number, direction: Direction, pace: Pace, lunch: number) {
  const moving = paceMinutes[pace];
  const passes = stopsFor(direction)
    .filter((s) => s.kind === "pass")
    .map((s) => {
      const part = share[direction][s.id];
      // Lunch is around Arabba, halfway, so it counts for the last two passes.
      return { stop: s, at: Math.round((start + moving * part + (part > 0.5 ? lunch : 0)) / 5) * 5 };
    });
  const last = passes[passes.length - 1];
  const spare = LAST_PASS - last.at;
  return { passes, last, spare, home: Math.round((start + moving + lunch) / 5) * 5, verdict: spare >= 60 ? "good" : spare >= 0 ? "tight" : "late" } as const;
}

export const clock = (minutes: number) => `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
