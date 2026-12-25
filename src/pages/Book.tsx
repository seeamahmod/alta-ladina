import { BookingFlow } from "../components/booking/BookingFlow";
import { Aside, Note, SectionHead } from "../components/ui";

export const Book = () => (
  <section className="wrap flex flex-col gap-10 pt-28 pb-18 lg:gap-14 lg:pt-41 lg:pb-30">
    <SectionHead as="h1" eyebrow="Winter 2026 / 27" title="Check availability." aside={<Aside>Dates, a room, maybe a guide. The price updates with every choice you make.</Aside>} />
    <BookingFlow />
    <Note>This is a demo. Prices and free rooms are sample data, nothing is reserved and we never ask for payment details.</Note>
  </section>
);
