import { useId, useState } from "react";
import { clock, LAST_PASS, planDay, type Direction, type Pace } from "../data/loop";
import { Choices } from "./Field";
import { Button } from "./ui";

const verdicts = {
  good: { title: "You make it, with time in hand.", tone: "bg-moss", text: "Keep an eye on the clock after lunch and enjoy the last pass." },
  tight: { title: "Possible, but tight.", tone: "bg-clay", text: "One long queue and it stops working. Start earlier or keep lunch short." },
  late: { title: "Not today.", tone: "bg-ember", text: "The lifts at the last pass will probably be closed. Start earlier, or ski half the loop and come back the same way." },
};

const spareText = (minutes: number) => {
  const m = Math.abs(minutes);
  const time = `${m >= 60 ? `${Math.floor(m / 60)} h ` : ""}${m % 60 ? `${m % 60} min` : ""}`.trim();
  return minutes >= 0 ? `${time || "0 min"} before 15:30` : `${time} after 15:30`;
};

export function DayPlanner() {
  const id = useId();
  const [start, setStart] = useState(9 * 60);
  const [direction, setDirection] = useState<Direction>("orange");
  const [pace, setPace] = useState<Pace>("steady");
  const [lunch, setLunch] = useState("60");
  const plan = planDay(start, direction, pace, Number(lunch));
  const verdict = verdicts[plan.verdict];

  return (
    <div className="grid gap-3 rounded-[32px] bg-snow p-3 lg:grid-cols-2">
      <div className="flex flex-col gap-8 rounded-[24px] bg-white p-6 [&_label]:bg-snow sm:p-9 lg:p-11">
        <div className="flex flex-col gap-3">
          <div className="flex items-end justify-between gap-4">
            <label htmlFor={id} className="t-small bg-transparent! font-medium">
              First lift from Selva
            </label>
            <output htmlFor={id} className="t-title tabular-nums">
              {clock(start)}
            </output>
          </div>
          <input id={id} type="range" min={510} max={750} step={15} value={start} aria-valuetext={clock(start)} onChange={(e) => setStart(Number(e.target.value))} className="h-11 w-full cursor-pointer accent-ember" />
          <p className="t-small flex justify-between text-stone">
            <span>08:30</span>
            <span>12:30</span>
          </p>
        </div>
        <Choices label="Which way round" name="direction" value={direction} onChange={(v) => setDirection(v as Direction)} options={[{ value: "orange", label: "Orange, clockwise" }, { value: "green", label: "Green, counterclockwise" }]} />
        <Choices label="How you ski" name="pace" value={pace} onChange={(v) => setPace(v as Pace)} options={[{ value: "easy", label: "Easy, many stops" }, { value: "steady", label: "Steady" }, { value: "quick", label: "Quick" }]} />
        <Choices label="Lunch" name="lunch" value={lunch} onChange={setLunch} options={[{ value: "0", label: "A bar in the lift" }, { value: "30", label: "30 min" }, { value: "60", label: "One hour" }, { value: "90", label: "90 min" }]} />
      </div>

      <div className="flex flex-col gap-8 rounded-[24px] bg-ink p-6 text-white sm:p-9 lg:p-11">
        <div role="status" className="flex flex-col gap-3">
          <p className={`t-small self-start rounded-full px-3 py-1.5 font-medium ${verdict.tone}`}>{spareText(plan.spare)}</p>
          <p className="font-display text-[2rem] leading-[1.12] font-medium tracking-[-0.03em] lg:text-[2.5rem]">{verdict.title}</p>
          <p className="text-white/75">{verdict.text}</p>
        </div>
        <ol className="flex flex-col">
          {[{ name: "Selva, first lift", at: start }, ...plan.passes.map((p) => ({ name: p.stop.name, at: p.at })), { name: "Back at the lodge", at: plan.home }].map((s, i, all) => (
            <li key={s.name} className="relative flex items-baseline justify-between gap-4 border-t border-white/12 py-3 pl-6">
              <span aria-hidden="true" className={`absolute top-1/2 left-0 size-2.5 -translate-y-1/2 rounded-full ${i === all.length - 2 ? "bg-clay" : "bg-white/40"}`} />
              <span>
                {s.name}
                {i === all.length - 2 && <span className="t-small text-white/60"> · last pass</span>}
              </span>
              <span className={`tabular-nums ${i === all.length - 2 && s.at > LAST_PASS ? "text-rose" : ""}`}>about {clock(s.at)}</span>
            </li>
          ))}
        </ol>
        <div className="mt-auto flex flex-col items-start gap-6">
          <p className="t-small max-w-[480px] text-white/60">A rough estimate from us, not a timetable. Lift times, queues, snow and wind change every day. Check the official lift status before you leave and again at lunch.</p>
          <Button to="/ski-school/matthias-demetz" tone="light">
            Ski it with Matthias
          </Button>
        </div>
      </div>
    </div>
  );
}
