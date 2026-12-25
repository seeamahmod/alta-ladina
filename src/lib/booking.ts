import { guideById, type GuideId } from "../data/guides";
import { packageById, type Nights, type PackageId } from "../data/packages";
import { roomById, rooms, type RoomId } from "../data/rooms";
import { addDays, numberWord } from "./format";

export type Rate = "quiet" | "regular" | "busy" | "peak";
const factor: Record<Rate, number> = { quiet: 1, regular: 1.1, busy: 1.25, peak: 1.4 };
export const rateLabel: Record<Rate, string> = { quiet: "Quiet week", regular: "Regular", busy: "School holidays", peak: "Christmas" };

/** Every Saturday of the lodge's season, 5 December 2026 to 3 April 2027 */
const weeks: { sat: string; rate: Rate; full?: RoomId[] }[] = [
  { sat: "2026-12-05", rate: "quiet" },
  { sat: "2026-12-12", rate: "regular" },
  { sat: "2026-12-19", rate: "busy" },
  { sat: "2026-12-26", rate: "peak", full: ["larch-suite", "family-suite", "forest-nook", "gable-loft"] },
  { sat: "2027-01-02", rate: "busy", full: ["family-suite", "swallows-nest"] },
  { sat: "2027-01-09", rate: "quiet" },
  { sat: "2027-01-16", rate: "quiet" },
  { sat: "2027-01-23", rate: "regular", full: ["pine-single"] },
  { sat: "2027-01-30", rate: "regular", full: ["stube-double", "alcove-twin"] },
  { sat: "2027-02-06", rate: "busy", full: ["family-suite", "gable-loft"] },
  { sat: "2027-02-13", rate: "busy", full: ["forest-nook"] },
  { sat: "2027-02-20", rate: "busy", full: ["larch-suite"] },
  { sat: "2027-02-27", rate: "regular" },
  { sat: "2027-03-06", rate: "regular" },
  { sat: "2027-03-13", rate: "quiet" },
  { sat: "2027-03-20", rate: "regular" },
  { sat: "2027-03-27", rate: "regular" },
];

export const months = [
  { value: "2026-12", label: "December" },
  { value: "2027-01", label: "January" },
  { value: "2027-02", label: "February" },
  { value: "2027-03", label: "March" },
];

const weekOf = (date: string) => weeks.find((w) => date >= w.sat && date < addDays(w.sat, 7));

/** Arrival days: Saturdays for a week, Wednesdays and Saturdays for three nights */
export const arrivals = (nights: Nights) =>
  weeks.flatMap((w) => (nights === 7 ? [{ date: w.sat, rate: w.rate }] : [{ date: w.sat, rate: w.rate }, { date: addDays(w.sat, 4), rate: w.rate }]));

export const isFull = (room: RoomId, date: string) => Boolean(date && weekOf(date)?.full?.includes(room));
export const isValidArrival = (date: string, nights: Nights) => arrivals(nights).some((a) => a.date === date);

export type Booking = {
  nights: Nights;
  date: string;
  adults: number;
  children: number;
  room: RoomId | "";
  pack: PackageId | "";
  guide: GuideId | "";
  guideUnits: number;
};

export const emptyBooking: Booking = { nights: 7, date: "", adults: 2, children: 0, room: "", pack: "", guide: "", guideUnits: 1 };

const toTen = (n: number) => Math.round(n / 10) * 10;
const rateFor = (date: string) => factor[weekOf(date)?.rate ?? "quiet"];

export const roomPrice = (room: RoomId, nights: Nights, date: string) => toTen(roomById(room)!.price * nights * rateFor(date));
export const packagePrice = (pack: PackageId, nights: Nights, date: string) => toTen(packageById(pack)!.price[nights] * rateFor(date));

/** Lowest room price for a party on a date, shown before a room is chosen */
export function lowestPrice(b: Pick<Booking, "nights" | "adults" | "children">, date: string) {
  const fitting = rooms.filter((r) => !roomProblem(r.id, { ...b, date }));
  return Math.min(...(fitting.length ? fitting : rooms).map((r) => roomPrice(r.id, b.nights, date)));
}

export const maxGuideUnits = (nights: Nights) => (nights === 7 ? 5 : 2);

export function quote(b: Booking) {
  const lines: { label: string; amount: number }[] = [];
  if (b.pack) lines.push({ label: `${packageById(b.pack)!.name}, ${b.nights} nights`, amount: packagePrice(b.pack, b.nights, b.date) });
  else if (b.room) lines.push({ label: `${roomById(b.room)!.name}, ${b.nights} nights`, amount: roomPrice(b.room, b.nights, b.date) });
  const guide = guideById(b.guide);
  if (guide) {
    const heads = guide.offer.perChild ? Math.max(1, b.children) : 1;
    lines.push({
      label: `${guide.offer.title}, ${b.guideUnits} ${guide.offer.unit}${b.guideUnits > 1 ? "s" : ""}${heads > 1 ? ` x ${heads}` : ""}`,
      amount: guide.offer.price * b.guideUnits * heads,
    });
  }
  return { lines, total: lines.reduce((sum, l) => sum + l.amount, 0) };
}

/** Why a room cannot be chosen, or an empty string when it can */
export function roomProblem(room: RoomId, b: Pick<Booking, "date" | "adults" | "children">) {
  const r = rooms.find((x) => x.id === room)!;
  if (b.adults + b.children > r.sleeps) return `Sleeps ${r.sleeps}`;
  if (isFull(room, b.date)) return "Full on these dates";
  return "";
}

/** Packages are priced for two adults; the family one adds up to three children. */
export function packageProblem(pack: PackageId, b: Pick<Booking, "date" | "adults" | "children">) {
  const p = packageById(pack)!;
  if (b.adults !== 2) return "For two adults";
  if (p.id !== "family-week" && b.children > 0) return "Without children";
  return roomProblem(p.room, b);
}

export const tooManyFor = (guide: GuideId, b: Pick<Booking, "adults" | "children">) => b.adults + b.children > (guideById(guide)!.maxPeople ?? Infinity);

export const guideProblem = (guide: GuideId, b: Booking) => {
  const { needsChild, maxPeople } = guideById(guide)!;
  if (needsChild && b.children === 0) return "Add a child in step one";
  if (maxPeople && tooManyFor(guide, b)) return `${numberWord(maxPeople)} people at most`;
  return "";
};

export const isPast = (date: string, today: string) => Boolean(today) && date < today;
export const localToday = () => {
  const d = new Date();
  return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())).toISOString().slice(0, 10);
};
export const monthOf = (iso: string) => (iso ? iso.slice(0, 7) : months[0].value);
