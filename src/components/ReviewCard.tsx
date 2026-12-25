import { packageById } from "../data/packages";
import type { Review } from "../data/reviews";

export const ReviewCard = ({ review, tone = "bg-white" }: { review: Review; tone?: string }) => (
  <figure className={`flex h-full flex-col gap-6 rounded-[28px] p-6 sm:p-8 ${tone}`}>
    <blockquote className="flex flex-col gap-6">
      <p className="t-card">“{review.title}”</p>
      <p className="text-stone">{review.text}</p>
    </blockquote>
    <figcaption className="mt-auto flex items-center gap-3 pt-2">
      <span aria-hidden="true" className="t-small grid size-11 shrink-0 place-items-center rounded-full bg-sand leading-none font-semibold">
        {review.initials}
      </span>
      <span className="flex flex-col leading-[1.4]">
        <span className="font-semibold">{review.name}</span>
        <span className="t-small text-stone">
          {review.from} · {packageById(review.package)!.name}
        </span>
      </span>
    </figcaption>
  </figure>
);
