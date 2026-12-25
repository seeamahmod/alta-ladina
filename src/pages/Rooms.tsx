import { useState } from "react";
import { Link } from "react-router-dom";
import { Photo } from "../components/Photo";
import { RoomSpecs } from "../components/RoomCard";
import { Aside, Button, Chip, FilterTabs, Note, SectionHead, TextLink } from "../components/ui";
import { everyRoom, rooms } from "../data/rooms";
import { euro, plural } from "../lib/format";

const options = [
  { value: "any", label: "Any number" },
  { value: "2", label: "2 guests" },
  { value: "3", label: "3 guests" },
  { value: "4", label: "4 guests" },
  { value: "5", label: "5 guests" },
  { value: "6", label: "6 or more" },
] as const;
type Guests = (typeof options)[number]["value"];

const fits = (guests: Guests, sleeps: number) => guests === "any" || sleeps >= Number(guests);

export function Rooms() {
  const [guests, setGuests] = useState<Guests>("any");
  const shown = rooms.filter((r) => fits(guests, r.sleeps));
  return (
    <>
      <section className="wrap flex flex-col gap-10 pt-28 pb-18 lg:gap-14 lg:pt-41 lg:pb-30">
        <SectionHead as="h1" eyebrow="Rooms and suites" title="Eight ways to sleep below the Sella." aside={<Aside>Twenty-four rooms and four family suites, all in larch or pine, all with breakfast and the sauna.</Aside>} />
        <div className="flex flex-col gap-3">
          <p className="t-small font-medium">How many of you?</p>
          <FilterTabs label="Filter rooms by number of guests" options={[...options]} value={guests} onChange={setGuests} />
        </div>
        <p role="status" className="unseen">
          {plural(shown.length, "room type")} shown
        </p>

        {shown.length ? (
          <ul key={guests} className={`flex flex-col gap-4 lg:gap-6 ${guests === "any" ? "" : "step-in"}`}>
            {shown.map((r, i) => (
              <li key={r.id} data-reveal>
                <article className="group relative grid overflow-hidden rounded-[28px] bg-white p-3 lg:grid-cols-[7fr_5fr]">
                  <div data-zoom="1.08" className={`relative aspect-[4/3] overflow-hidden rounded-[20px] lg:aspect-auto lg:min-h-[440px] ${i % 2 ? "lg:order-last" : ""}`}>
                    <Photo name={r.photos[0].name} alt={r.photos[0].alt} sizes="(min-width: 1366px) 756px, (min-width: 1024px) 55vw, 100vw" className={r.photos[0].focus} />
                    {r.badge && <Chip className="absolute top-3 left-3">{r.badge}</Chip>}
                  </div>
                  <div className="flex flex-col gap-6 px-3 pt-6 pb-4 md:p-6 lg:justify-between lg:p-9">
                    <div className="flex flex-col gap-4">
                      <p className="t-small text-stone">{r.count}</p>
                      <h2 className="font-display text-[2rem] leading-[1.12] font-medium tracking-[-0.03em] lg:text-[2.5rem]">
                        <Link to={`/rooms/${r.id}`} className="before:absolute before:inset-0">
                          {r.name}
                        </Link>
                      </h2>
                      <p className="max-w-[380px] text-stone">{r.line}</p>
                      <RoomSpecs room={r} />
                    </div>
                    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-t border-line pt-6">
                      <p className="flex flex-col">
                        <span className="t-small text-stone">From</span>
                        <span className="t-title">
                          {euro(r.price)} <span className="font-sans text-base tracking-normal text-stone">/ night</span>
                        </span>
                      </p>
                      <Button to={`/book?room=${r.id}`} className="relative z-1">
                        Check dates
                      </Button>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        ) : (
          <div className="step-in flex flex-col items-start gap-4 rounded-[28px] bg-white p-7 lg:p-12">
            <h2 className="t-title">No single room for that many</h2>
            <p className="max-w-[520px] text-stone">Our biggest suite sleeps five. For larger groups we put two rooms next to each other on the first floor, with the kids club stairs in between.</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button to="/contact?topic=group">Ask for two rooms</Button>
              <button type="button" onClick={() => setGuests("any")} className="min-h-11 font-medium underline decoration-clay underline-offset-4">
                Show all rooms
              </button>
            </div>
          </div>
        )}
        <Note>Sample prices for a concept lodge. They are the lowest nightly rate for the whole room and rise in school holidays.</Note>
      </section>

      <section aria-labelledby="every-room" className="bg-white">
        <div className="wrap section-y grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div className="relative min-h-[320px] overflow-hidden md:max-lg:min-h-[560px] rounded-[24px]" data-parallax-img="0.92">
            <Photo name="bathroom" alt="Folded towels on a wooden bench in a pale stone shower" sizes="(min-width: 1024px) 560px, 100vw" />
          </div>
          <div className="flex flex-col gap-8 lg:py-10">
            <h2 id="every-room" data-split className="t-h2">
              The same in every room.
            </h2>
            <ul className="grid sm:grid-cols-2 sm:gap-x-8">
              {everyRoom.map((e) => (
                <li key={e} className="border-t border-line py-4.5">
                  {e}
                </li>
              ))}
            </ul>
            <TextLink to="/packages" className="self-start">
              Rooms with pass and dinner included
            </TextLink>
          </div>
        </div>
      </section>
    </>
  );
}
