import { Link } from "react-router-dom";
import { Score } from "../components/Score";
import { ReviewCard } from "../components/ReviewCard";
import { SectionHead } from "../components/ui";
import { reviews } from "../data/reviews";

export const GuestStories = () => (
  <section data-section="09" aria-labelledby="stories">
    <div className="wrap section-y flex flex-col gap-10 lg:gap-14">
      <SectionHead
        id="stories"
        eyebrow="Guest stories"
        title="Families come back. Every winter."
        aside={
          <Link to="/reviews" aria-label="4.9 from 640 stays. Read all guest stories" className="group self-start lg:self-auto">
            <Score />
          </Link>
        }
      />
      <ul data-stagger className="card-rail lg:grid-cols-3">
        {reviews.slice(0, 3).map((r) => (
          <li key={r.name} className="w-[84vw] max-w-[380px] lg:w-auto lg:max-w-none">
            <ReviewCard review={r} />
          </li>
        ))}
      </ul>
    </div>
  </section>
);
