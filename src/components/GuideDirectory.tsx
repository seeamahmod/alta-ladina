import { useState } from "react";
import { guideFilters, guides, type GuideFilter } from "../data/guides";
import { plural } from "../lib/format";
import { GuideCard } from "./GuideCard";
import { FilterTabs } from "./ui";

export function GuideDirectory() {
  const [filter, setFilter] = useState<GuideFilter>("all");
  const shown = guides.filter((g) => filter === "all" || g.tags.includes(filter));
  return (
    <div className="flex flex-col gap-8 lg:gap-12">
      <FilterTabs label="Filter guides" options={guideFilters} value={filter} onChange={setFilter} />
      <p role="status" className="unseen">
        {plural(shown.length, "guide")} shown
      </p>
      <ul key={filter} data-stagger className={`card-rail lg:grid-cols-3 ${filter === "all" ? "" : "step-in"}`}>
        {shown.map((g) => (
          <li key={g.id} className="flex">
            <GuideCard guide={g} />
          </li>
        ))}
      </ul>
    </div>
  );
}
