import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CheckIcon, MinusIcon } from "../components/icons";
import { nightOptions } from "../components/PackagePicker";
import { Photo } from "../components/Photo";
import { BackLink, Button, Eyebrow, Note, Switch } from "../components/ui";
import { guideById } from "../data/guides";
import { packageById, packages, type Nights } from "../data/packages";
import { roomById } from "../data/rooms";
import { euro } from "../lib/format";
import { NotFound } from "./NotFound";

export function PackagePage() {
  const pack = packageById(useParams().id);
  const [nights, setNights] = useState<Nights>(7);
  if (!pack) return <NotFound />;
  const room = roomById(pack.room)!;
  const guide = guideById(pack.guide);
  return (
    <>
      <section className="wrap grid items-end gap-8 pt-24 md:grid-cols-2 lg:gap-20 lg:pt-33">
        <div className="flex flex-col gap-5 md:self-stretch">
          <BackLink to="/packages">All packages</BackLink>
          <h1 data-split className="t-hero md:mt-auto">
            {pack.name}
          </h1>
          <p className="t-item max-w-[424px] leading-[1.3] lg:pb-3">{pack.line}</p>
        </div>
        <div className={`relative overflow-hidden rounded-[24px] lg:rounded-[32px] ${pack.frame}`}>
          <Photo priority name={pack.photo} alt={pack.alt} sizes="(min-width: 1366px) 620px, (min-width: 768px) 50vw, 100vw" className={pack.focus} />
        </div>
      </section>

      <section aria-labelledby="days" className="wrap section-y grid items-start gap-12 lg:grid-cols-[1fr_360px] lg:gap-12 desk:grid-cols-[1fr_424px] desk:gap-20">
        <div className="flex flex-col gap-12 lg:gap-16">
          <p className="max-w-[660px] text-xl leading-[1.5]">{pack.about}</p>
          <div className="flex flex-col gap-8">
            <div className="flex flex-wrap items-center justify-between gap-5">
              <h2 id="days" className="t-h2">
                Day by day.
              </h2>
              <Switch label="Length of stay" options={nightOptions} value={nights} onChange={setNights} />
            </div>
            <ol key={nights} className="step-in flex flex-col gap-2">
              {pack.days[nights].map((d) => (
                <li key={d.day} className="grid gap-x-6 gap-y-1 rounded-[20px] bg-white px-6 py-5 sm:grid-cols-[110px_1fr]">
                  <span className="t-small pt-1 font-medium text-ember">{d.day}</span>
                  <span className="flex flex-col gap-1">
                    <span className="t-label">{d.title}</span>
                    <span className="text-stone">{d.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid gap-10 sm:grid-cols-2">
            {[
              { title: "Also included", items: pack.extras, icon: CheckIcon },
              { title: "Not included", items: pack.notIncluded, icon: MinusIcon },
            ].map(({ title, items, icon: Glyph }) => (
              <div key={title} className="flex flex-col gap-4">
                <h2 className="t-item">{title}</h2>
                <ul className="flex flex-col gap-3">
                  {items.map((t) => (
                    <li key={t} className="flex gap-2.5 text-stone">
                      <Glyph className="mt-0.75 shrink-0 text-clay" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <aside aria-label="Price" className="flex flex-col gap-7 rounded-[28px] bg-ink p-6 text-white sm:p-8 lg:sticky lg:top-26">
          <p className="flex flex-col gap-1">
            <span className="t-small text-white/70">{nights} nights, from</span>
            <span key={nights} className="step-in flex items-end gap-2">
              <span className="font-display text-[3.5rem] leading-[1.12] font-medium tracking-[-0.04em]">{euro(pack.price[nights])}</span>
              <span className="pb-[3px] text-white/70">/ 2 adults</span>
            </span>
          </p>
          <ul className="flex flex-col gap-3 border-t border-white/12 pt-6">
            {pack.includes[nights].map((t) => (
              <li key={t} className="flex gap-2.5">
                <CheckIcon size={20} className="mt-0.5 shrink-0" />
                {t}
              </li>
            ))}
          </ul>
          <Button to={`/book?package=${pack.id}&nights=${nights}`} tone="light" wide>
            Pick your dates
          </Button>
          <div className="flex flex-col border-t border-white/12">
            {[{ label: "You sleep in", name: room.name, to: `/rooms/${room.id}`, photo: room.photos[0].name, focus: room.photos[0].focus }, ...(guide ? [{ label: "You ski with", name: guide.name, to: `/ski-school/${guide.id}`, photo: guide.photo, focus: guide.focus }] : [])].map((l) => (
              <Link key={l.to} to={l.to} className="group flex items-center gap-4 border-b border-white/12 py-4 last:border-0 last:pb-0">
                <span className="relative size-14 shrink-0 overflow-hidden rounded-[14px]">
                  <Photo name={l.photo} alt="" sizes="56px" className={l.focus} />
                </span>
                <span className="flex flex-col leading-[1.4]">
                  <span className="t-small text-white/70">{l.label}</span>
                  <span className="link-line self-start font-medium">{l.name}</span>
                </span>
              </Link>
            ))}
          </div>
          <Note className="text-white/70!">Sample price for a quiet week. This concept cannot be booked.</Note>
        </aside>
      </section>

      <section aria-labelledby="others" className="bg-white">
        <div className="wrap section-y flex flex-col gap-8">
          <Eyebrow>Not quite right?</Eyebrow>
          <h2 id="others" className="unseen">
            Other packages
          </h2>
          <ul className="flex flex-col">
            {packages
              .filter((p) => p.id !== pack.id)
              .map((p) => (
                <li key={p.id} className="group relative flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-t border-line py-6 last:border-b">
                  <h3 className="t-h2">
                    <Link to={`/packages/${p.id}`} className="before:absolute before:inset-0">
                      {p.name}
                    </Link>
                  </h3>
                  <p className="text-stone">
                    {p.line} From {euro(p.price[3])}.
                  </p>
                </li>
              ))}
          </ul>
        </div>
      </section>
    </>
  );
}
