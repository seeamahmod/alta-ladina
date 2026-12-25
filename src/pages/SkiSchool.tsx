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
    <section className="pt-18 lg:pt-25">
      <div className="inset-card flex min-h-[560px] flex-col justify-end px-5 py-8 text-white md:px-8 lg:min-h-[min(680px,calc(100svh-116px))] lg:py-14 desk:px-0">
        <Photo priority name="kids-lesson" alt="Small child in an orange jacket and white helmet learning to ski" sizes="100vw" className="object-[34%_8%] md:object-[40%_8%]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(23_21_26/0.05),rgb(23_21_26/0.12)_30%,rgb(23_21_26/0.72)_75%)]" />
        <div className="relative mx-auto flex w-full max-w-[1320px] flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-[800px] flex-col gap-5">
            <Eyebrow>Ski school</Eyebrow>
            <h1 data-split className="t-cta">
              Small groups, warm hands, real progress.
            </h1>
          </div>
          <p className="max-w-[340px] text-white/85">Three guides who live here. You ski with the same person all week, and they learn your name on day one.</p>
        </div>
      </div>
    </section>

    <section aria-labelledby="directory" className="wrap section-y flex flex-col gap-8">
      <h2 id="directory" data-split className="t-h2">
        Who would you like to ski with?
      </h2>
      <GuideDirectory />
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
                <Photo name={g.photo} alt="" sizes="64px" className="object-top" />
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
