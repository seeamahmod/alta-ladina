import { useState } from "react";
import { ReviewCard } from "../components/ReviewCard";
import { Score } from "../components/Score";
import { FilterTabs, Note, SectionHead } from "../components/ui";
import { packages, type PackageId } from "../data/packages";
import { reviews } from "../data/reviews";
import { plural } from "../lib/format";
import { FirstTracks } from "../sections/FirstTracks";

type Filter = PackageId | "all";
const options: { value: Filter; label: string }[] = [{ value: "all", label: "All stories" }, ...packages.map((p) => ({ value: p.id, label: p.name }))];

export function Reviews() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = reviews.filter((r) => filter === "all" || r.package === filter);
  return (
    <>
      <section className="wrap flex flex-col gap-10 pt-28 pb-18 lg:gap-12 lg:pt-41 lg:pb-30">
        <SectionHead as="h1" eyebrow="Guest stories" title="What people say on the way home." aside={<Score />} />
        <FilterTabs label="Filter stories by package" options={options} value={filter} onChange={setFilter} />
        <p role="status" className="unseen">
          {plural(shown.length, "story", "stories")} shown
        </p>
        <ul key={filter} className={`gap-4 md:columns-2 lg:columns-3 lg:gap-6 ${filter === "all" ? "" : "step-in"}`}>
          {shown.map((r, i) => (
            <li key={r.name} className="mb-4 break-inside-avoid lg:mb-6">
              <ReviewCard review={r} tone={i % 5 === 3 ? "bg-sand [&_figcaption>span:first-child]:bg-white" : "bg-white"} />
            </li>
          ))}
        </ul>
        <Note>These guests, their words and the score are invented. A real lodge would show verified reviews here.</Note>
      </section>
      <FirstTracks />
    </>
  );
}
