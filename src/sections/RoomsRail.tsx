import { RailArrows } from "../components/RailArrows";
import { RoomCard } from "../components/RoomCard";
import { Button, SectionHead } from "../components/ui";
import { rooms } from "../data/rooms";
import { useRail } from "../lib/rail";

export function RoomsRail() {
  const rail = useRail();
  return (
  <section data-section="03" aria-labelledby="stay">
    <div className="wrap section-y flex flex-col gap-10 lg:gap-14">
      <SectionHead
        id="stay"
        eyebrow="Stay"
        title="Larch rooms. Sella views."
        aside={
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 lg:justify-end">
            <Button to="/rooms" tone="light">
              View all rooms
            </Button>
            <RailArrows rail={rail} label="rooms" />
          </div>
        }
      />
      <ul ref={rail.ref} onScroll={rail.onScroll} data-stagger className="card-rail-wide">
        {rooms.map((r) => (
          <li key={r.id}>
            <RoomCard room={r} />
          </li>
        ))}
      </ul>
    </div>
  </section>
  );
}
