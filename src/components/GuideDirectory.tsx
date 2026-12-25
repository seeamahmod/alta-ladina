import { useState } from "react";
import { guideFilters, guides, type GuideFilter } from "../data/guides";
import { plural } from "../lib/format";
import { useRail } from "../lib/rail";
import { GuideCard } from "./GuideCard";
import { RailArrows } from "./RailArrows";
import { FilterTabs } from "./ui";

/** Filter and cards. On the home page they stay one rail, on the ski school page they become a grid on desktop. */
export function GuideDirectory({ grid = false }: { grid?: boolean }) {
  const [filter, setFilter] = useState<GuideFilter>("all");
  const rail = useRail(filter);
  const shown = guides.filter((g) => filter === "all" || g.tags.includes(filter));
  return (
    <div className="flex flex-col gap-8 lg:gap-12">
      <div className="flex flex-col gap-4 sm:h-11 sm:flex-row sm:items-center sm:justify-between lg:h-10">
        <FilterTabs label="Filter guides" options={guideFilters} value={filter} onChange={setFilter} />
        <RailArrows rail={rail} label="guides" className={`self-end sm:self-auto ${grid ? "lg:hidden" : ""}`} />
      </div>
      <p role="status" className="unseen">
        {plural(shown.length, "guide")} shown
      </p>
      <ul key={filter} ref={rail.ref} onScroll={rail.onScroll} data-stagger className={`${grid ? "card-rail lg:grid-cols-3" : "card-rail-wide"} ${filter === "all" ? "" : "step-in"}`}>
        {shown.map((g) => (
          <li key={g.id} className="flex">
            <GuideCard guide={g} wholeHead={grid} />
          </li>
        ))}
      </ul>
    </div>
  );
}
