import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { guideById } from "../../data/guides";
import { packageById } from "../../data/packages";
import { roomById } from "../../data/rooms";
import { emptyBooking, localToday, packageProblem, quote, roomProblem, tooManyFor, type Booking } from "../../lib/booking";
import { euro, numberWord, stayLabel } from "../../lib/format";
import { useLenis } from "../../lib/motion";
import { DemoResult } from "../Field";
import { CheckIcon } from "../icons";
import { Button } from "../ui";
import { DetailsStep } from "./DetailsStep";
import { GuideStep } from "./GuideStep";
import { RoomStep } from "./RoomStep";
import { Summary } from "./Summary";
import { WeekStep } from "./WeekStep";

const steps = [
  { short: "Week", title: "Pick your week", next: "Choose a room" },
  { short: "Room", title: "Pick a room or a package", next: "Add a guide" },
  { short: "Guide", title: "Add a guide, if you like", next: "Your details" },
  { short: "Details", title: "Almost there", next: "" },
];

/** Drops choices that no longer fit the dates or the number of guests, and says so. */
function tidy(b: Booking): { booking: Booking; note: string } {
  const problem = b.pack ? packageProblem(b.pack, b) : b.room ? roomProblem(b.room, b) : "";
  let next = b;
  let note = "";
  if (problem) {
    const name = b.pack ? packageById(b.pack)!.name : roomById(b.room)!.name;
    next = { ...next, room: "", pack: "" };
    note = `${name} does not fit any more (${problem.toLowerCase()}). Please choose again in step two.`;
  }
  if (next.guide && next.guide !== packageById(next.pack)?.guide && tooManyFor(next.guide, next)) {
    const { first, maxPeople } = guideById(next.guide)!;
    note = note || `${first} guides ${numberWord(maxPeople!).toLowerCase()} people at most, so we removed the guide.`;
    next = { ...next, guide: "" };
  }
  if (next.pack && packageById(next.pack)!.guide === next.guide) next = { ...next, guide: "" };
  return { booking: next, note };
}

export function BookingFlow() {
  const { search } = useLocation();
  const lenis = useLenis();
  const [booking, setBooking] = useState<Booking>(emptyBooking);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [step, setStep] = useState(0);
  const [done, setDone] = useState("");
  const [today, setToday] = useState("");
  const panel = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  // Read after mount: the server does not know the date or the link the visitor came from.
  useEffect(() => {
    setToday(localToday());
    const q = new URLSearchParams(search);
    const pack = packageById(q.get("package") ?? "");
    const room = roomById(q.get("room") ?? "");
    const guide = guideById(q.get("guide") ?? "");
    setBooking({
      ...emptyBooking,
      nights: q.get("nights") === "3" ? 3 : 7,
      pack: pack?.id ?? "",
      room: pack?.room ?? room?.id ?? "",
      guide: guide?.id ?? "",
      adults: room && !pack ? Math.min(emptyBooking.adults, room.sleeps) : emptyBooking.adults,
      children: pack?.id === "family-week" || (room && room.sleeps >= 4) ? 2 : guide?.needsChild ? 1 : 0,
    });
  }, [search]);

  const update = (change: Partial<Booking>) => {
    const result = tidy({ ...booking, ...change });
    setBooking(result.booking);
    setNote(result.note);
    setError("");
  };

  const goTo = (n: number) => {
    setStep(n);
    setError("");
    setNote("");
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      const top = panel.current!.getBoundingClientRect().top + window.scrollY - 110;
      if (window.scrollY > top) lenis ? lenis.scrollTo(top) : window.scrollTo(0, top);
    });
  };

  const missing = (n: number) => (n > 0 && !booking.date ? "Please choose an arrival day first." : n > 1 && !booking.room ? "Please choose a room or a package first." : "");
  const tryStep = (n: number) => {
    const problem = missing(n);
    if (problem) setError(problem);
    else goTo(n);
  };
  const reset = () => {
    setBooking(emptyBooking);
    setDone("");
    goTo(0);
  };

  const { total } = quote(booking);
  const current = steps[step];

  return (
    <div ref={panel} className="grid items-start gap-4 lg:grid-cols-[1fr_340px] lg:gap-6 desk:grid-cols-[1fr_424px]">
      <div className="min-w-0 rounded-[28px] bg-white p-5 sm:p-8 lg:p-11">
        {done ? (
          <DemoResult title={`Benvenuto, ${done}. This is where it would be yours.`} onReset={reset} resetLabel="Plan another stay">
            <p>
              {stayLabel(booking.date, booking.nights)}, {packageById(booking.pack)?.name ?? roomById(booking.room)?.name}
              {booking.guide && ` and ${guideById(booking.guide)!.first} as your guide`}. Total {euro(total)}.
            </p>
            <p>A real lodge would now confirm the room and write to you. Alta Ladina is a concept, so nothing has been reserved.</p>
          </DemoResult>
        ) : (
          <>
            <ol className="mb-9 grid grid-cols-4 gap-2" aria-label="Booking steps">
              {steps.map((s, i) => (
                <li key={s.short}>
                  <button type="button" aria-current={i === step ? "step" : undefined} onClick={() => tryStep(i)} className="group flex min-h-11 w-full flex-col items-start gap-2 text-left">
                    <span className={`h-1 w-full rounded-full transition-colors duration-500 ${i <= step ? "bg-clay" : "bg-sand"}`} />
                    <span className={`t-small flex items-center gap-1 font-medium ${i === step ? "" : "text-stone"}`}>
                      {i < step && <CheckIcon size={14} className="text-clay" />}
                      {s.short}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <h2 ref={heading} tabIndex={-1} className="t-title mb-7 outline-none lg:text-[2rem]">
              {current.title}
            </h2>
            <div key={step} className="step-in">
              {step === 0 && <WeekStep booking={booking} update={update} today={today} />}
              {step === 1 && <RoomStep booking={booking} update={update} />}
              {step === 2 && <GuideStep booking={booking} update={update} />}
              {step === 3 && <DetailsStep onDone={(name) => { setDone(name); requestAnimationFrame(() => lenis ? lenis.scrollTo(0) : window.scrollTo(0, 0)); }} onBack={() => goTo(2)} />}
            </div>
            <p role="alert" className="mt-6 font-medium text-ember empty:hidden">
              {error}
            </p>
            <p role="status" className="mt-6 rounded-[16px] bg-snow px-5 py-4 empty:hidden">
              {note}
            </p>
            {step < 3 && (
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-7">
                <Button onClick={() => tryStep(step + 1)}>{current.next}</Button>
                {step > 0 && (
                  <button type="button" onClick={() => goTo(step - 1)} className="min-h-11 font-medium underline decoration-clay underline-offset-4">
                    Back
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>
      <div className="lg:sticky lg:top-26">
        <Summary booking={booking} />
      </div>
    </div>
  );
}
