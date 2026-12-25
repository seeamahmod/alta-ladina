import type { ReactNode } from "react";
import { packages } from "../../data/packages";
import type { PhotoName } from "../../data/photos";
import { rooms } from "../../data/rooms";
import { packagePrice, packageProblem, roomPrice, roomProblem } from "../../lib/booking";
import { euro } from "../../lib/format";
import { CheckIcon } from "../icons";
import { Photo } from "../Photo";
import type { StepProps } from "./types";

type OptionProps = { name: string; text: ReactNode; photo: PhotoName; focus?: string; price?: string; problem?: string; selected: boolean; onSelect: () => void };

/** One choice in a list: photo, name, price, and the reason when it is not available */
export const Option = ({ name, text, photo, focus = "object-[50%_30%]", price, problem, selected, onSelect }: OptionProps) => (
  <button
    type="button"
    aria-pressed={selected}
    disabled={Boolean(problem)}
    onClick={onSelect}
    className={`flex w-full items-center gap-4 rounded-[22px] p-2.5 pr-4 text-left transition-colors duration-300 disabled:cursor-not-allowed sm:pr-5 ${selected ? "bg-ink text-white" : problem ? "ring-1 ring-line ring-inset" : "bg-snow hover:bg-sand"}`}
  >
    <span className={`relative size-20 shrink-0 overflow-hidden rounded-[16px] sm:size-28 ${problem ? "opacity-50 grayscale" : ""}`}>
      <Photo name={photo} alt="" sizes="112px" className={focus} />
    </span>
    <span className={`flex min-w-0 grow flex-col gap-0.5 ${problem ? "text-stone" : ""}`}>
      <span className="t-label">{name}</span>
      <span className={`t-small ${selected ? "text-white/70" : "text-stone"}`}>{text}</span>
      <span className={`pt-1 font-medium ${problem ? "t-small text-ember" : ""}`}>{problem || price}</span>
    </span>
    <span aria-hidden="true" className={`grid size-7 shrink-0 place-items-center rounded-full ${selected ? "bg-white text-ink" : problem ? "hidden" : "border border-stone/40"}`}>
      {selected && <CheckIcon size={16} />}
    </span>
  </button>
);

export const RoomStep = ({ booking, update }: StepProps) => (
  <div className="flex flex-col gap-10">
    <div className="flex flex-col gap-4">
      <h3 className="t-item">Just the room</h3>
      <p className="t-small text-stone">Breakfast, sauna and ski room included.</p>
      <ul className="flex flex-col gap-2.5">
        {rooms.map((r) => (
          <li key={r.id}>
            <Option
              name={r.name}
              text={`Sleeps ${r.sleeps}, ${r.size} m², ${r.feature.toLowerCase().replace("sassolungo", "Sassolungo")}`}
              photo={r.photos[0].name}
              focus={r.photos[0].focus}
              price={euro(roomPrice(r.id, booking.nights, booking.date))}
              problem={roomProblem(r.id, booking)}
              selected={!booking.pack && booking.room === r.id}
              onSelect={() => update({ room: r.id, pack: "" })}
            />
          </li>
        ))}
      </ul>
    </div>
    <div className="flex flex-col gap-4">
      <h3 className="t-item">With pass and dinner</h3>
      <p className="t-small text-stone">Packages for two adults. The Family Week takes up to three children.</p>
      <ul className="flex flex-col gap-2.5">
        {packages.map((p) => (
          <li key={p.id}>
            <Option
              name={p.name}
              text={p.includes[booking.nights].join(", ")}
              photo={p.photo}
              focus={p.focus}
              price={euro(packagePrice(p.id, booking.nights, booking.date))}
              problem={packageProblem(p.id, booking)}
              selected={booking.pack === p.id}
              onSelect={() => update({ pack: p.id, room: p.room })}
            />
          </li>
        ))}
      </ul>
    </div>
  </div>
);
