import { RoomCard } from "../components/RoomCard";
import { Button, SectionHead } from "../components/ui";
import { rooms } from "../data/rooms";

export const RoomsRail = () => (
  <section data-section="03" aria-labelledby="stay">
    <div className="wrap section-y flex flex-col gap-10 lg:gap-14">
      <SectionHead
        id="stay"
        eyebrow="Stay"
        title="Larch rooms. Sella views."
        aside={
          <Button to="/rooms" tone="light" className="self-start lg:self-auto">
            View all rooms
          </Button>
        }
      />
      <ul data-stagger className="card-rail lg:grid-cols-3">
        {rooms.map((r) => (
          <li key={r.id}>
            <RoomCard room={r} />
          </li>
        ))}
      </ul>
    </div>
  </section>
);
