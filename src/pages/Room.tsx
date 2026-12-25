import { Link, useParams } from "react-router-dom";
import { Photo } from "../components/Photo";
import { RoomSpecs } from "../components/RoomCard";
import { BackLink, Button, Eyebrow, Note, TextLink } from "../components/ui";
import { packages } from "../data/packages";
import { everyRoom, roomById, roomsAfter } from "../data/rooms";
import { roomPrice } from "../lib/booking";
import { euro } from "../lib/format";
import { CheckIcon } from "../components/icons";
import { NotFound } from "./NotFound";

/** Same room, same seven nights, three different weeks */
const sampleWeeks = [
  { label: "Quiet week in January", date: "2027-01-09" },
  { label: "Early March", date: "2027-03-06" },
  { label: "School holidays", date: "2027-02-13" },
];

export function RoomPage() {
  const room = roomById(useParams().id);
  if (!room) return <NotFound />;
  const pack = packages.find((p) => p.room === room.id);
  const others = roomsAfter(room, 4);
  const [main, ...rest] = room.photos;
  return (
    <>
      <section className="wrap flex flex-col gap-8 pt-24 lg:gap-10 lg:pt-33">
        <BackLink to="/rooms">All rooms</BackLink>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h1 data-split className="t-hero">
            {room.name}
          </h1>
          <RoomSpecs room={room} tone="white" />
        </div>
        <div className="grid gap-3 md:grid-cols-[2fr_1fr] lg:gap-6">
          <div className="relative aspect-[4/3.6] overflow-hidden rounded-[24px] md:aspect-[864/680] lg:rounded-[32px]">
            <Photo priority name={main.name} alt={main.alt} sizes="(min-width: 1366px) 864px, (min-width: 768px) 66vw, 100vw" className={main.focus} />
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-1 lg:gap-6">
            {rest.map((p) => (
              <div key={p.name} className="relative aspect-square overflow-hidden rounded-[24px] md:aspect-auto lg:rounded-[32px]">
                <Photo name={p.name} alt={p.alt} sizes="(min-width: 1366px) 432px, (min-width: 768px) 33vw, 50vw" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-label={`About the ${room.name}`} className="wrap section-y grid items-start gap-12 lg:grid-cols-[1fr_360px] lg:gap-12 desk:grid-cols-[1fr_424px] desk:gap-20">
        <div className="flex flex-col gap-10 lg:gap-14">
          <p data-split className="t-statement max-w-[760px]">
            {room.line}
          </p>
          <div className="flex max-w-[620px] flex-col gap-4 text-lg leading-[1.6] text-stone">
            {room.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="grid gap-x-8 sm:grid-cols-2">
            {[{ label: "Beds", value: room.beds }, ...room.facts, { label: "Good for", value: room.goodFor }].map((f) => (
              <div key={f.label} className="flex flex-col gap-1 border-t border-line py-5">
                <dt className="t-small font-medium text-ember">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-col gap-5">
            <h2 className="t-title">Always included</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {everyRoom.map((e) => (
                <li key={e} className="flex gap-2.5">
                  <CheckIcon size={20} className="mt-0.5 shrink-0 text-clay" />
                  {e}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside aria-label="Prices" className="flex flex-col gap-7 rounded-[28px] bg-white p-6 sm:p-8 lg:sticky lg:top-26">
          <p className="flex flex-col gap-1">
            <span className="t-small text-stone">Whole room, breakfast included, from</span>
            <span className="font-display text-[3.5rem] leading-[1.12] font-medium tracking-[-0.04em]">
              {euro(room.price)} <span className="font-sans text-base tracking-normal text-stone">/ night</span>
            </span>
          </p>
          <div className="flex flex-col gap-3 border-t border-line pt-6">
            <h2 className="font-sans text-base font-medium">Seven nights, for example</h2>
            <dl className="flex flex-col gap-2">
              {sampleWeeks.map((w) => (
                <div key={w.date} className="flex justify-between gap-4">
                  <dt className="text-stone">{w.label}</dt>
                  <dd className="font-medium tabular-nums">{euro(roomPrice(room.id, 7, w.date))}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Button to={`/book?room=${room.id}`} wide>
            Check your dates
          </Button>
          {pack && (
            <Link to={`/packages/${pack.id}`} className="group rounded-[20px] bg-snow p-5 transition-colors duration-300 hover:bg-sand">
              <span className="t-small text-stone">With passes and dinner</span>
              <span className="block font-medium">
                {pack.name}, from {euro(pack.price[7])} for 7 nights
              </span>
            </Link>
          )}
          <Note>Sample prices. Alta Ladina is a concept and cannot be booked.</Note>
        </aside>
      </section>

      <section aria-labelledby="other-rooms" className="bg-white">
        <div className="wrap section-y flex flex-col gap-8 lg:gap-12">
          <div className="flex flex-col gap-5">
            <Eyebrow>Or this one?</Eyebrow>
            <h2 id="other-rooms" className="t-h2">
              The other rooms.
            </h2>
          </div>
          <ul className="grid gap-4 md:grid-cols-2 lg:gap-6">
            {others.map((r) => (
              <li key={r.id} className="group relative flex items-center gap-5 rounded-[28px] bg-snow p-3 pr-6">
                <span className="relative size-28 shrink-0 overflow-hidden rounded-[20px] sm:size-40">
                  <Photo name={r.photos[0].name} alt="" sizes="160px" className={r.photos[0].focus} />
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="t-title">
                    <Link to={`/rooms/${r.id}`} className="link-line before:absolute before:inset-0">
                      {r.name}
                    </Link>
                  </h3>
                  <p className="text-stone">
                    Sleeps {r.sleeps}, {r.size} m², from {euro(r.price)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <TextLink to="/rooms" className="self-start">
            All eight room types
          </TextLink>
        </div>
      </section>
    </>
  );
}
