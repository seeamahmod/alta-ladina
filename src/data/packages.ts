import type { GuideId } from "./guides";
import type { PhotoName } from "./photos";
import type { RoomId } from "./rooms";

export type PackageId = "sella-classic" | "family-week" | "guided-powder";
export type Nights = 7 | 3;

export type Package = {
  id: PackageId;
  name: string;
  popular?: boolean;
  /** Lowest price for two adults */
  price: Record<Nights, number>;
  includes: Record<Nights, string[]>;
  room: RoomId;
  guide?: GuideId;
  photo: PhotoName;
  alt: string;
  /** Part of the photo to keep in wide crops */
  focus: string;
  /** Shape of the frame on wide pages. Tall photos need a tall frame, or a head goes missing. */
  frame: "aspect-[5/4]" | "aspect-[4/5]";
  line: string;
  about: string;
  extras: string[];
  notIncluded: string[];
  days: Record<Nights, { day: string; title: string; text: string }[]>;
};

export const packages: Package[] = [
  {
    id: "sella-classic",
    name: "Sella Classic",
    price: { 7: 2480, 3: 1140 },
    includes: {
      7: ["Larch suite, half board", "6 day Dolomiti Superski", "Heated ski room"],
      3: ["Larch suite, half board", "2 day Dolomiti Superski", "Heated ski room"],
    },
    room: "larch-suite",
    photo: "sella-towers",
    alt: "Skier carving down a groomed piste below the Sella towers",
    focus: "object-[50%_45%]",
    frame: "aspect-[5/4]",
    line: "The view, the pass and dinner. You do the rest.",
    about: "For two people who know how to ski and want a week with nothing left to organise. Ski the loop once in each direction and still have days left over.",
    extras: ["First morning on the loop with one of our guides", "Afternoon cake by the stove", "Sauna every day"],
    notIncluded: ["Lunch on the hill", "Ski rental", "Local tax, paid at the lodge"],
    days: {
      7: [
        { day: "Sat", title: "Arrive slowly", text: "Boots go on the warmer, you go to the sauna. Dinner at 19:30." },
        { day: "Sun", title: "The loop with a guide", text: "Orange direction, home before the light turns." },
        { day: "Mon to Wed", title: "Your own days", text: "Ask at breakfast and we mark a quiet route on the map." },
        { day: "Thu", title: "The loop again", text: "Green direction this time. It feels like a new mountain." },
        { day: "Fri", title: "Last tracks", text: "Six ski days done. A long evening in the stube." },
        { day: "Sat", title: "Breakfast, then home", text: "Rooms are yours until 10:30, the ski room all day." },
      ],
      3: [
        { day: "Day 1", title: "Arrive slowly", text: "Boots go on the warmer, you go to the sauna." },
        { day: "Day 2", title: "The loop with a guide", text: "All four passes, lunch at a hut on the way." },
        { day: "Day 3", title: "Your own day", text: "We mark a route on the map at breakfast." },
        { day: "Day 4", title: "Breakfast, then home", text: "Rooms are yours until 10:30." },
      ],
    },
  },
  {
    id: "family-week",
    name: "Family Week",
    popular: true,
    price: { 7: 3240, 3: 1490 },
    includes: {
      7: ["Family suite with bunk room", "Kids ski school, 5 mornings", "Night sledging and fondue"],
      3: ["Family suite with bunk room", "Kids ski school, 2 mornings", "Night sledging and fondue"],
    },
    room: "family-suite",
    guide: "elena-runggaldier",
    photo: "kids-lesson",
    alt: "Small child in an orange jacket and helmet learning to ski next to a teacher",
    focus: "object-top",
    frame: "aspect-[4/5]",
    line: "The children ski in the morning. So do you.",
    about: "Two adults and up to three children in one suite. Elena takes the children at 09:15, the kids club has them after lunch, and dinner comes early for those who need it.",
    extras: ["Superski pass for both adults", "Half board, early dinner at 18:15", "Kids club every afternoon, ages 4 to 10"],
    notIncluded: ["Passes for children over the free age", "Ski rental", "Local tax, paid at the lodge"],
    days: {
      7: [
        { day: "Sat", title: "Arrive and fit skis", text: "Rental is at the door, so nobody carries anything." },
        { day: "Sun", title: "Meet Elena", text: "First morning on the nursery slope. Parents get two hours alone." },
        { day: "Mon to Wed", title: "Mornings on skis", text: "Ski school until 12:30, kids club or a nap after lunch." },
        { day: "Thu", title: "Last lesson, first race", text: "Everybody wins something. Then night sledging and fondue." },
        { day: "Fri", title: "Ski together", text: "The children choose the runs. You will be surprised." },
        { day: "Sat", title: "Breakfast, then home", text: "One last look for the lost glove." },
      ],
      3: [
        { day: "Day 1", title: "Arrive and fit skis", text: "Rental is at the door, so nobody carries anything." },
        { day: "Day 2", title: "Meet Elena", text: "First morning on the nursery slope, fondue in the evening." },
        { day: "Day 3", title: "First real lift", text: "Second morning with Elena, then an hour on the sledge." },
        { day: "Day 4", title: "Breakfast, then home", text: "One last look for the lost glove." },
      ],
    },
  },
  {
    id: "guided-powder",
    name: "Guided Powder",
    price: { 7: 4160, 3: 1980 },
    includes: {
      7: ["5 days with an IFMGA guide", "Avalanche kit included", "Rifugio lunches on the hill"],
      3: ["2 days with an IFMGA guide", "Avalanche kit included", "Rifugio lunches on the hill"],
    },
    room: "larch-suite",
    guide: "giulia-senoner",
    photo: "powder",
    alt: "Skier in a pink jacket and white helmet turning in deep snow",
    focus: "object-[50%_30%]",
    frame: "aspect-[5/4]",
    line: "Giulia, four people at most, and whatever fell overnight.",
    about: "For strong skiers who want to leave the piste with someone who knows it. Giulia picks the terrain each morning after reading the avalanche bulletin.",
    extras: ["Superski pass for both adults", "Half board in a Larch Suite", "Transceiver practice on day one"],
    notIncluded: ["Powder skis, 45 euro a day from our rental", "Off-piste insurance", "Local tax, paid at the lodge"],
    days: {
      7: [
        { day: "Sat", title: "Arrive, fit the kit", text: "Transceiver, shovel and probe are waiting in your room." },
        { day: "Sun", title: "Practice day", text: "Search drills in the morning, first lines in the afternoon." },
        { day: "Mon to Thu", title: "Where the snow is", text: "Four more days with Giulia. The plan is made at breakfast." },
        { day: "Fri", title: "Rest or repeat", text: "Ski the loop, sleep late, or sit in the sauna with no plan at all." },
        { day: "Sat", title: "Breakfast, then home", text: "Rooms are yours until 10:30." },
      ],
      3: [
        { day: "Day 1", title: "Arrive, fit the kit", text: "Transceiver, shovel and probe are waiting in your room." },
        { day: "Day 2", title: "Practice, then powder", text: "Search drills first, lines after that." },
        { day: "Day 3", title: "Where the snow is", text: "A full day with Giulia and a long hut lunch." },
        { day: "Day 4", title: "Breakfast, then home", text: "Rooms are yours until 10:30." },
      ],
    },
  },
];

export const packageById = (id: string | undefined) => packages.find((p) => p.id === id);

/** Rows of the comparison table, in the order of `packages` */
export const compareRows: { label: string; values: [string, string, string] }[] = [
  { label: "Room", values: ["Larch Suite", "Family Suite", "Larch Suite"] },
  { label: "Sleeps", values: ["2", "2 adults, 3 children", "2"] },
  { label: "Meals", values: ["Half board", "Half board, early sitting", "Half board, hut lunches"] },
  { label: "Superski pass", values: ["Both adults", "Both adults", "Both adults"] },
  { label: "With a guide", values: ["First morning", "Children, every morning", "Full days"] },
  { label: "Best for", values: ["Confident skiers", "Families", "Strong off-piste skiers"] },
];
