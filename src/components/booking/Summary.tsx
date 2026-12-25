import { quote, type Booking } from "../../lib/booking";
import { euro, plural, stayLabel } from "../../lib/format";

const party = (b: Booking) => [plural(b.adults, "adult"), b.children > 0 && plural(b.children, "child", "children")].filter(Boolean).join(", ");

export function Summary({ booking }: { booking: Booking }) {
  const { lines, total } = quote(booking);
  return (
    <div className="flex flex-col gap-6 rounded-[28px] bg-ink p-6 text-white sm:p-8">
      <h2 className="t-item">Your stay</h2>
      <dl className="flex flex-col gap-3">
        <div className="flex justify-between gap-6">
          <dt className="text-white/70">Dates</dt>
          <dd className="text-right">{booking.date ? stayLabel(booking.date, booking.nights) : "Not chosen yet"}</dd>
        </div>
        <div className="flex justify-between gap-6">
          <dt className="text-white/70">Guests</dt>
          <dd className="text-right">{party(booking)}</dd>
        </div>
        {lines.map((l) => (
          <div key={l.label} className="flex justify-between gap-6 border-t border-white/12 pt-3">
            <dt className="text-white/70">{l.label}</dt>
            <dd className="tabular-nums">{euro(l.amount)}</dd>
          </div>
        ))}
      </dl>
      <p aria-live="polite" className="flex items-end justify-between gap-4 border-t border-white/12 pt-5">
        <span className="pb-1 text-white/70">Total</span>
        <span className="font-display text-[2.5rem] leading-[1.12] font-medium tracking-[-0.04em] tabular-nums">{lines.length ? euro(total) : "€0"}</span>
      </p>
      <p className="t-small text-white/70">Without the local tax, about 2 to 3 euro per person and night from the age of 14, paid at the lodge.</p>
    </div>
  );
}
