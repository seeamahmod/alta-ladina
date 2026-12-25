import { Link, useParams } from "react-router-dom";
import { ArrowRightIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { BackLink, Button, Chip, Note } from "../components/ui";
import { guideById, guides } from "../data/guides";
import { euro } from "../lib/format";
import { NotFound } from "./NotFound";

export function GuidePage() {
  const guide = guideById(useParams().id);
  if (!guide) return <NotFound />;
  const next = guides[(guides.indexOf(guide) + 1) % guides.length];
  return (
    <>
      <section className="wrap grid items-start gap-10 pt-24 pb-18 lg:grid-cols-[1fr_1fr] lg:gap-20 lg:pt-33 lg:pb-30">
        <div className="relative aspect-[4/4.6] overflow-hidden rounded-[28px] lg:sticky lg:top-26 lg:aspect-auto lg:h-[min(760px,calc(100svh-130px))] lg:rounded-[32px]">
          <Photo priority name={guide.photo} alt={guide.alt} sizes="(min-width: 1024px) 620px, 100vw" className="object-[50%_20%]" />
          <Chip className="absolute top-4 left-4">{guide.badge}</Chip>
        </div>

        <div className="flex flex-col gap-10 lg:gap-14 lg:pt-6">
          <div className="flex flex-col gap-5">
            <BackLink to="/ski-school">All guides</BackLink>
            <h1 data-split className="t-hero">
              {guide.name}
            </h1>
            <p className="text-lg text-stone">{guide.role}</p>
          </div>

          <blockquote className="border-l-2 border-clay pl-6">
            <p className="t-statement">“{guide.quote}”</p>
          </blockquote>

          <div className="flex max-w-[560px] flex-col gap-4 text-lg leading-[1.6] text-stone">
            {guide.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="flex flex-col gap-5">
            <h2 className="t-title">
              A {guide.offer.unit} with {guide.first}
            </h2>
            <ol className="flex flex-col">
              {guide.day.map((d) => (
                <li key={d.time} className="grid grid-cols-[72px_1fr] border-t border-line py-4">
                  <span className="font-medium text-ember tabular-nums">{d.time}</span>
                  {d.text}
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col gap-6 rounded-[28px] bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="t-label font-sans">{guide.offer.title}</h2>
                <p className="text-stone">{guide.offer.group}</p>
              </div>
              <p className="t-title">
                {euro(guide.offer.price)} <span className="font-sans text-base tracking-normal text-stone">/ {guide.offer.unit}</span>
              </p>
            </div>
            <dl className="grid gap-4 border-t border-line pt-6 sm:grid-cols-2">
              <div>
                <dt className="t-small text-stone">Next free</dt>
                <dd className="font-medium">{guide.nextFree}</dd>
              </div>
              <div>
                <dt className="t-small text-stone">Speaks</dt>
                <dd className="font-medium">{guide.languages}</dd>
              </div>
            </dl>
            <Button to={`/book?guide=${guide.id}`} wide>
              Book with {guide.first}
            </Button>
            <Note>An invented guide with sample dates and prices.</Note>
          </div>
        </div>
      </section>

      <section aria-label="Next guide" className="bg-white">
        <Link to={`/ski-school/${next.id}`} className="group wrap flex items-center justify-between gap-6 py-12 lg:py-18">
          <span className="flex flex-col gap-2">
            <span className="t-small text-stone">Next guide</span>
            <span className="t-h2">{next.name}</span>
          </span>
          <span aria-hidden="true" className="grid size-13 shrink-0 place-items-center rounded-full bg-ink text-white transition-colors duration-300 group-hover:bg-ember lg:size-20">
            <ArrowRightIcon size={24} />
          </span>
        </Link>
      </section>
    </>
  );
}
