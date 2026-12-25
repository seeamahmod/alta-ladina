import { Link } from "react-router-dom";
import type { Guide, GuideId } from "../data/guides";
import { ArrowRightIcon } from "./icons";
import { Photo } from "./Photo";
import { Chip } from "./ui";

/** The design centres these three portraits on the home page. */
const designed = new Set<GuideId>(["matthias-demetz", "giulia-senoner", "elena-runggaldier"]);

/** The photo and name open the profile, the link at the bottom goes straight to booking. */
export const GuideCard = ({ guide, wholeHead = false }: { guide: Guide; wholeHead?: boolean }) => (
  <article className="flex w-[84vw] max-w-[380px] flex-col gap-5 rounded-[28px] bg-white p-3 pb-6 lg:w-full lg:max-w-none">
    <div className="group relative flex flex-col gap-5">
      <div data-zoom="1.08" className="relative aspect-[400/380] overflow-hidden rounded-[20px]">
        <Photo name={guide.photo} alt={guide.alt} sizes="(min-width: 1366px) 400px, (min-width: 1024px) 33vw, 380px" className={wholeHead || !designed.has(guide.id) ? guide.focus : ""} />
        <Chip className="absolute top-3 left-3">{guide.badge}</Chip>
      </div>
      <div className="flex flex-col gap-1.5 px-3">
        <h3 className="font-display text-2xl leading-[1.12] font-medium tracking-[-0.02em]">
          <Link to={`/ski-school/${guide.id}`} className="link-line before:absolute before:inset-0 before:z-1">
            {guide.name}
          </Link>
        </h3>
        <p className="text-stone">{guide.role}</p>
      </div>
    </div>
    <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-4 px-3">
      <p className="flex flex-col leading-[1.4] whitespace-nowrap">
        <span className="t-small text-stone">Next free</span>
        <span className="font-medium">{guide.nextFree}</span>
      </p>
      <Link to={`/book?guide=${guide.id}`} className="group -my-3 inline-flex min-h-11 items-center gap-2 whitespace-nowrap leading-[1.2] font-medium">
        <span className="link-line">Book with {guide.first}</span>
        <ArrowRightIcon className="shrink-0 transition-transform duration-500 ease-out-soft group-hover:translate-x-1" />
      </Link>
    </div>
  </article>
);
