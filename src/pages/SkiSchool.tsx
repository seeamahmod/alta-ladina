import { Link } from "react-router-dom";
import { GuideDirectory } from "../components/GuideDirectory";
import { Photo } from "../components/Photo";
import { Button, Eyebrow, Note, TextLink } from "../components/ui";
import { guides } from "../data/guides";
import { euro } from "../lib/format";

const rules = [
  { title: "Helmets for everyone", text: "In Italy a certified helmet is compulsory at every age, on skis, boards and sledges. We rent them at the door." },
  { title: "Insurance", text: "Third-party liability cover is required by law. Check your travel policy, or add it when you buy the pass." },
  { title: "Off the piste", text: "Transceiver, shovel and probe where there is avalanche risk. Our guides bring them and teach you how they work." },
];

export const SkiSchool = () => (
  <>
    <section className="px-2 pt-18 md:px-4 lg:pt-25">
      <div className="rounded-[24px] bg-white md:rounded-[32px]">
        <div className="mx-auto grid max-w-[1320px] items-end gap-8 p-3 md:grid-cols-2 md:gap-10 md:p-5 lg:gap-20 desk:px-0 desk:py-8">
          <div className="flex flex-col gap-5 px-2 pt-7 md:pb-5 lg:pb-10">
            <Eyebrow>Ski school</Eyebrow>
            <h1 data-split className="t-cta">
              Small groups, warm hands, real progress.
            </h1>
            <p className="max-w-[400px] pt-1 text-stone">Eight guides who live here. You ski with the same person all week, and they learn your name on day one.</p>
          </div>
          <div className="relative aspect-[4/5] w-full max-w-[560px] justify-self-end overflow-hidden rounded-[20px] md:rounded-[24px]">
            <Photo priority name="kids-lesson" alt="Instructor in a green jacket bending down to a small child in an orange jacket on skis" sizes="(min-width: 1024px) 560px, (min-width: 768px) 50vw, 100vw" />
          </div>
        </div>
      </div>
    </section>

    <section aria-labelledby="directory" className="wrap section-y flex flex-col gap-8">
      <h2 id="directory" data-split className="t-h2">
        Who would you like to ski with?
      </h2>
      <GuideDirectory grid />
      <Note>The guides, their free days and their prices are sample content for this concept.</Note>
    </section>

    <section aria-labelledby="prices" className="bg-white">
      <div className="wrap section-y grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div className="flex flex-col items-start gap-6">
          <h2 id="prices" data-split className="t-h2">
            What it costs.
          </h2>
          <p className="max-w-[360px] text-stone">Prices are per group, not per head, except for the kids mornings. Your ski pass is separate unless you book a package.</p>
          <Button to="/book">Add a guide to your stay</Button>
        </div>
        <ul data-stagger className="flex flex-col">
          {guides.map((g) => (
            <li key={g.id} className="group relative flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line py-6 last:border-b">
              <span className="relative size-16 shrink-0 overflow-hidden rounded-full">
                <Photo name={g.photo} alt="" sizes="64px" className={g.focus} />
              </span>
              <div className="min-w-0 grow basis-40">
                <h3 className="t-label">
                  <Link to={`/ski-school/${g.id}`} className="link-line before:absolute before:inset-0">
                    {g.offer.title}
                  </Link>
                </h3>
                <p className="text-stone">
                  With {g.first}. {g.offer.group}.
                </p>
              </div>
              <p className="t-title">
                {euro(g.offer.price)} <span className="font-sans text-base tracking-normal text-stone">/ {g.offer.unit}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section aria-labelledby="rules" className="wrap section-y flex flex-col gap-10 lg:gap-14">
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <h2 id="rules" data-split className="t-h2">
          Three rules before you start.
        </h2>
        <TextLink to="/faq#rules">More on the rules</TextLink>
      </div>
      <ul data-stagger className="grid gap-4 md:grid-cols-3 lg:gap-6">
        {rules.map((r) => (
          <li key={r.title} className="flex flex-col gap-3 rounded-[24px] bg-white p-6 lg:p-8">
            <h3 className="t-item">{r.title}</h3>
            <p className="text-stone">{r.text}</p>
          </li>
        ))}
      </ul>
    </section>
  </>
);
