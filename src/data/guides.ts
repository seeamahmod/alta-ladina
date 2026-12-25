import type { PhotoName } from "./photos";

export type GuideId = "matthias-demetz" | "giulia-senoner" | "elena-runggaldier";
export type GuideFilter = "all" | "kids" | "freeride" | "sella-ronda";

export type Guide = {
  id: GuideId;
  name: string;
  first: string;
  role: string;
  badge: string;
  nextFree: string;
  tags: Exclude<GuideFilter, "all">[];
  photo: PhotoName;
  alt: string;
  quote: string;
  story: string[];
  languages: string;
  /** Offer that can be added while booking */
  offer: { title: string; unit: "day" | "morning"; price: number; group: string };
  day: { time: string; text: string }[];
};

export const guideFilters: { value: GuideFilter; label: string }[] = [
  { value: "all", label: "All guides" },
  { value: "kids", label: "Kids" },
  { value: "freeride", label: "Freeride" },
  { value: "sella-ronda", label: "Sella Ronda" },
];

export const guides: Guide[] = [
  {
    id: "matthias-demetz",
    name: "Matthias Demetz",
    first: "Matthias",
    role: "Head of ski school · 31 winters",
    badge: "Sella Ronda",
    nextFree: "Tue 22 Dec",
    tags: ["sella-ronda", "kids"],
    photo: "matthias",
    alt: "Matthias Demetz in a dark red ski jacket in front of the Dolomites",
    quote: "Ski the shady side first. The sun will still be there after lunch.",
    story: [
      "Matthias is the third generation at the lodge and has taught here for 31 winters. He knows which lift queues at ten and which one never does.",
      "On day one he skis with every new group for an hour, watches quietly, and then plans the week around what he saw. Families like him because he never hurries a child and never lets a parent get bored.",
    ],
    languages: "Ladin, Italian, German, English",
    offer: { title: "Private Sella Ronda day", unit: "day", price: 420, group: "Up to five people" },
    day: [
      { time: "08:15", text: "Boots on in the ski room, a look at the wind and the lift report" },
      { time: "08:30", text: "First lift up, two easy runs to warm up" },
      { time: "10:00", text: "On the loop, one pass at a time" },
      { time: "13:00", text: "Lunch at a hut he books in the morning" },
      { time: "15:00", text: "Last pass behind you, slow run home" },
    ],
  },
  {
    id: "giulia-senoner",
    name: "Giulia Senoner",
    first: "Giulia",
    role: "IFMGA freeride guide",
    badge: "Best for powder",
    nextFree: "Mon 21 Dec",
    tags: ["freeride", "sella-ronda"],
    photo: "giulia",
    alt: "Giulia Senoner in a pink jacket and knitted hat on a sunny slope",
    quote: "A good powder day starts with knowing when to turn back.",
    story: [
      "Giulia grew up two streets away and learned to read snow from her father. She guides off-piste groups of four at most, so everyone skis and nobody waits.",
      "Every day with her starts with the avalanche bulletin and a transceiver check at the door. If the slope is wrong she says so, and there is always a second plan.",
    ],
    languages: "Ladin, Italian, German, English",
    offer: { title: "Freeride day with avalanche kit", unit: "day", price: 520, group: "Up to four people" },
    day: [
      { time: "07:45", text: "Bulletin, map and coffee at the long table" },
      { time: "08:15", text: "Transceiver, shovel and probe check for everyone" },
      { time: "09:00", text: "First line, close to the lifts, to see how you ski" },
      { time: "11:00", text: "Further out, where the snow is best that day" },
      { time: "14:30", text: "Back on the piste before the light goes flat" },
    ],
  },
  {
    id: "elena-runggaldier",
    name: "Elena Runggaldier",
    first: "Elena",
    role: "Kids and first timers",
    badge: "Best for kids",
    nextFree: "Today, 14:00",
    tags: ["kids"],
    photo: "elena",
    alt: "Elena Runggaldier wearing a ski helmet and goggles below rocky peaks",
    quote: "First we learn to fall over. After that everything is easy.",
    story: [
      "Elena teaches children from four and grown-ups who swore they would never try. Her groups stay small and her pockets are full of dried apple.",
      "She climbs in summer, which explains the rope and the patience. By the third morning most of her beginners ride a real lift. By the fifth they want to race her.",
    ],
    languages: "Ladin, Italian, German, English",
    offer: { title: "Kids morning, small group", unit: "morning", price: 70, group: "Per child, ages 4 to 12" },
    day: [
      { time: "09:15", text: "Meet at the lodge door, helmets and gloves on" },
      { time: "09:30", text: "Games on the nursery slope, no poles yet" },
      { time: "10:45", text: "Hot chocolate, very important" },
      { time: "11:15", text: "Magic carpet, then the first small lift" },
      { time: "12:30", text: "Back for lunch, and the kids club in the afternoon" },
    ],
  },
];

export const guideById = (id: string | undefined) => guides.find((g) => g.id === id);
