import { guides } from "../../data/guides";
import { packageById } from "../../data/packages";
import { guideProblem, maxGuideUnits } from "../../lib/booking";
import { euro } from "../../lib/format";
import { Counter } from "../Field";
import { Option } from "./RoomStep";
import type { StepProps } from "./types";

export function GuideStep({ booking, update }: StepProps) {
  const included = packageById(booking.pack)?.guide;
  const chosen = guides.find((g) => g.id === booking.guide);
  return (
    <div className="flex flex-col gap-6">
      <ul className="flex flex-col gap-2.5">
        <li>
          <Option name="No guide for now" text="You can still decide at breakfast" photo="winter-path" price="No extra cost" selected={!booking.guide} onSelect={() => update({ guide: "" })} />
        </li>
        {guides.map((g) => (
          <li key={g.id}>
            <Option
              name={g.name}
              text={`${g.offer.title}. ${g.offer.group}`}
              photo={g.photo}
              focus={g.focus}
              price={`${euro(g.offer.price)} a ${g.offer.unit}${g.offer.perChild ? " and child" : ""}`}
              problem={included === g.id ? "Already in your package" : guideProblem(g.id, booking)}
              selected={booking.guide === g.id}
              onSelect={() => update({ guide: g.id, guideUnits: booking.guide === g.id ? booking.guideUnits : 1 })}
            />
          </li>
        ))}
      </ul>
      {chosen && (
        <div className="step-in">
          <Counter label={chosen.offer.unit === "morning" ? "Mornings" : "Days"} note={`With ${chosen.first}`} value={booking.guideUnits} min={1} max={maxGuideUnits(booking.nights)} onChange={(guideUnits) => update({ guideUnits })} />
        </div>
      )}
    </div>
  );
}
