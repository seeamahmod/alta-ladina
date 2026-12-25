import type { Booking } from "../../lib/booking";

export type StepProps = { booking: Booking; update: (change: Partial<Booking>) => void };
