import { Link } from "react-router-dom";
import type { Room } from "../data/rooms";
import { euro } from "../lib/format";
import { ArrowRightIcon } from "./icons";
import { Photo } from "./Photo";
import { Chip } from "./ui";

export const RoomSpecs = ({ room, tone = "sand" }: { room: Room; tone?: "sand" | "white" }) => (
  <ul className="flex flex-wrap gap-2">
    {[`Sleeps ${room.sleeps}`, `${room.size} m²`, room.feature].map((s) => (
      <li key={s} className="flex">
        <Chip tone={tone}>{s}</Chip>
      </li>
    ))}
  </ul>
);

export const RoomCard = ({ room }: { room: Room }) => (
  <article className="group relative flex w-[82vw] max-w-[380px] flex-col gap-5 lg:w-full lg:max-w-none">
    <div data-zoom className="relative aspect-[424/440] overflow-hidden rounded-[24px]">
      <Photo name={room.photos[0].name} alt={room.photos[0].alt} sizes="(min-width: 1366px) 424px, (min-width: 1024px) 33vw, 380px" className={room.photos[0].focus} />
      {room.badge && <Chip className="absolute top-4 left-4">{room.badge}</Chip>}
    </div>
    <RoomSpecs room={room} />
    <div className="flex items-center justify-between gap-4">
      <div className="flex flex-col gap-1">
        <h3 className="t-title">
          <Link to={`/rooms/${room.id}`} className="before:absolute before:inset-0 before:z-1 before:rounded-[24px]">
            {room.name}
          </Link>
        </h3>
        <p className="text-stone">From {euro(room.price)} / night</p>
      </div>
      <span aria-hidden="true" className="grid size-13 shrink-0 place-items-center rounded-full bg-ink text-white transition-colors duration-300 group-hover:bg-ember">
        <ArrowRightIcon size={20} />
      </span>
    </div>
  </article>
);
