import { useState } from "react";
import { arrivals, isPast, isValidArrival, lowestPrice, maxGuideUnits, monthOf, months, packagePrice, rateLabel, roomPrice, type Booking } from "../../lib/booking";
import { dayLabel, euro } from "../../lib/format";
import { Counter } from "../Field";
import { nightOptions } from "../PackagePicker";
import { FilterTabs, Switch } from "../ui";
import type { StepProps } from "./types";

const priceOn = (b: Booking, date: string) => (b.pack ? packagePrice(b.pack, b.nights, date) : b.room ? roomPrice(b.room, b.nights, date) : lowestPrice(b, date));

export function WeekStep({ booking, update, today }: StepProps & { today: string }) {
  const [picked, setPicked] = useState("");
  const firstOpen = arrivals(booking.nights).find((a) => !isPast(a.date, today))?.date ?? "";
  const month = picked || monthOf(booking.date || firstOpen);
  const dates = arrivals(booking.nights).filter((a) => monthOf(a.date) === month);

  return (
    <div className="flex flex-col gap-9">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 desk:grid-cols-2">
        <Counter label="Adults" value={booking.adults} min={1} max={5} onChange={(adults) => update({ adults })} />
        <Counter label="Children" note="Up to 12 years" value={booking.children} min={0} max={4} onChange={(children) => update({ children })} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Switch
          label="Length of stay"
          options={nightOptions}
          value={booking.nights}
          onChange={(nights) => update({ nights, guideUnits: Math.min(booking.guideUnits, maxGuideUnits(nights)), date: isValidArrival(booking.date, nights) ? booking.date : "" })}
        />
        <p className="t-small text-stone">{booking.nights === 7 ? "Saturday to Saturday" : "From Wednesday or Saturday"}</p>
      </div>
      <div className="flex flex-col gap-4">
        <FilterTabs label="Month" tone="sand" options={months} value={month} onChange={setPicked} />
        <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {dates.map(({ date, rate }) => {
            const past = isPast(date, today);
            const on = booking.date === date;
            return (
              <li key={date}>
                <button
                  type="button"
                  disabled={past}
                  aria-pressed={on}
                  onClick={() => update({ date })}
                  className={`flex h-full w-full flex-col items-start gap-0.5 rounded-[18px] px-4 py-3.5 text-left transition-colors duration-300 disabled:cursor-not-allowed disabled:bg-transparent disabled:text-stone/60 disabled:ring-1 disabled:ring-line disabled:ring-inset sm:px-5 ${on ? "bg-ink text-white" : "bg-snow hover:bg-sand"}`}
                >
                  <span className="font-medium">{dayLabel(date)}</span>
                  <span className={`t-small ${on ? "text-white/70" : "text-stone"}`}>{past ? "In the past" : rateLabel[rate]}</span>
                  {!past && (
                    <span className="t-small pt-2 font-medium">
                      {!booking.pack && !booking.room && "from "}
                      {euro(priceOn(booking, date))}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
        {dates.every((d) => isPast(d.date, today)) && <p className="text-stone">No open dates left in this month. Try the next one.</p>}
      </div>
    </div>
  );
}
