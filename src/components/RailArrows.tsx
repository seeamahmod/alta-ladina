import type { Rail } from "../lib/rail";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

const look = "grid size-13 place-items-center rounded-full transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-40";

/** Previous and next buttons for a rail. `label` names the cards, for example "rooms". */
export const RailArrows = ({ rail, label, className = "" }: { rail: Rail; label: string; className?: string }) => (
  <div className={`flex shrink-0 gap-3 ${className}`}>
    <button type="button" aria-label={`Previous ${label}`} disabled={rail.ends.start} onClick={() => rail.go(-1)} className={`${look} bg-white enabled:hover:bg-sand`}>
      <ArrowLeftIcon size={20} />
    </button>
    <button type="button" aria-label={`Next ${label}`} disabled={rail.ends.end} onClick={() => rail.go(1)} className={`${look} bg-ink text-white enabled:hover:bg-ember`}>
      <ArrowRightIcon size={20} />
    </button>
  </div>
);
