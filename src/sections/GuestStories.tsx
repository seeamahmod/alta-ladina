import { Link } from "react-router-dom";
import { RailArrows } from "../components/RailArrows";
import { Score } from "../components/Score";
import { ReviewCard } from "../components/ReviewCard";
import { SectionHead } from "../components/ui";
import { reviews } from "../data/reviews";
import { useRail } from "../lib/rail";

export function GuestStories() {
  const rail = useRail();
  return (
  <section data-section="09" aria-labelledby="stories">
    <div className="wrap section-y flex flex-col gap-10 lg:gap-14">
      <SectionHead
        id="stories"
        eyebrow="Guest stories"
        title="Families come back. Every winter."
        aside={
          <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 lg:justify-end">
            <Link to="/reviews" aria-label="4.9 from 640 stays. Read all guest stories" className="group">
              <Score />
            </Link>
            <RailArrows rail={rail} label="stories" />
          </div>
        }
      />
      <ul ref={rail.ref} onScroll={rail.onScroll} data-stagger className="card-rail-wide">
        {reviews.map((r) => (
          <li key={r.name} className="flex">
              <div className="w-[84vw] max-w-[380px] lg:w-full lg:max-w-none">
                <ReviewCard review={r} />
              </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
  );
}
