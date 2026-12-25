import type { PhotoName } from "./photos";

export type GuideId = "matthias-demetz" | "giulia-senoner" | "elena-runggaldier" | "rosa-insam" | "elias-mussner" | "nadia-comploj" | "ivo-ploner" | "daniel-stuffer";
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
  /** Part of the portrait to keep in square and wide frames, so the head stays whole */
  focus: string;
  alt: string;
  quote: string;
  story: string[];
  languages: string;
  /** Offer that can be added while booking */
  offer: { title: string; unit: "day" | "morning"; price: number; group: string; perChild?: boolean };
  /** Biggest group this guide takes */
  maxPeople?: number;
  /** Only teaches children, so the booking needs at least one */
  needsChild?: boolean;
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
    focus: "object-top",
    alt: "Matthias Demetz in a dark red ski jacket in front of the Dolomites",
    quote: "Ski the shady side first. The sun will still be there after lunch.",
    story: [
      "Matthias is the third generation at the lodge and has taught here for 31 winters. He knows which lift queues at ten and which one never does.",
      "On day one he skis with every new group for an hour, watches quietly, and then plans the week around what he saw. Families like him because he never hurries a child and never lets a parent get bored.",
    ],
    languages: "Ladin, Italian, German, English",
    offer: { title: "Private Sella Ronda day", unit: "day", price: 420, group: "Up to five people" },
    maxPeople: 5,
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
    focus: "object-top",
    alt: "Giulia Senoner in a pink jacket and knitted hat on a sunny slope",
    quote: "A good powder day starts with knowing when to turn back.",
    story: [
      "Giulia grew up two streets away and learned to read snow from her father. She guides off-piste groups of four at most, so everyone skis and nobody waits.",
      "Every day with her starts with the avalanche bulletin and a transceiver check at the door. If the slope is wrong she says so, and there is always a second plan.",
    ],
    languages: "Ladin, Italian, German, English",
    offer: { title: "Freeride day with avalanche kit", unit: "day", price: 520, group: "Up to four people" },
    maxPeople: 4,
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
    focus: "object-top",
    alt: "Elena Runggaldier wearing a ski helmet and goggles below rocky peaks",
    quote: "First we learn to fall over. After that everything is easy.",
    story: [
      "Elena teaches children from four and grown-ups who swore they would never try. Her groups stay small and her pockets are full of dried apple.",
      "She climbs in summer, which explains the rope and the patience. By the third morning most of her beginners ride a real lift. By the fifth they want to race her.",
    ],
    languages: "Ladin, Italian, German, English",
    offer: { title: "Kids morning, small group", unit: "morning", price: 70, group: "Per child, ages 4 to 12", perChild: true },
    needsChild: true,
    day: [
      { time: "09:15", text: "Meet at the lodge door, helmets and gloves on" },
      { time: "09:30", text: "Games on the nursery slope, no poles yet" },
      { time: "10:45", text: "Hot chocolate, very important" },
      { time: "11:15", text: "Magic carpet, then the first small lift" },
      { time: "12:30", text: "Back for lunch, and the kids club in the afternoon" },
    ],
  },
  {
    id: "rosa-insam",
    name: "Rosa Insam",
    first: "Rosa",
    role: "Gentle returns · 49 winters",
    badge: "Back on skis",
    nextFree: "Mon 4 Jan",
    tags: ["sella-ronda"],
    photo: "rosa",
    focus: "object-top",
    alt: "Rosa Insam, white-haired and smiling in a red jacket, with rocky peaks in evening light behind her",
    quote: "The mountain is not in a hurry. Why would we be?",
    story: [
      "Rosa has taught for 49 winters and has seen every kind of comeback: new knees, long breaks, one bad fall in 1998. She starts with your boots, then your breathing, then the easiest blue run she knows.",
      "When you are ready she takes you round the Sella Ronda in spring snow, at a pace that leaves time for cake. She has never been the last one home.",
    ],
    languages: "Ladin, Italian, German, English",
    offer: { title: "Slow morning for returners", unit: "morning", price: 180, group: "Up to three people" },
    maxPeople: 3,
    day: [
      { time: "09:30", text: "Coffee, and an honest talk about knees" },
      { time: "10:00", text: "One wide blue run, three times" },
      { time: "11:00", text: "Bench in the sun, small corrections" },
      { time: "11:30", text: "A second slope, a little longer" },
      { time: "12:30", text: "Down to the lodge while the snow is still good" },
    ],
  },
  {
    id: "elias-mussner",
    name: "Elias Mussner",
    first: "Elias",
    role: "Technique and carving coach",
    badge: "Best for carving",
    nextFree: "Tue 5 Jan",
    tags: ["sella-ronda"],
    photo: "elias",
    focus: "object-top",
    alt: "Elias Mussner laughing in an orange hat and ski goggles, skis over his shoulder",
    quote: "You are one small mistake away from a very good turn.",
    story: [
      "Elias raced until he was nineteen, then noticed that he liked explaining turns more than winning with them. He films two runs, shows you ten seconds of each, and fixes one thing at a time.",
      "He is the guide for people who ski every red run and still feel stuck. By the afternoon you hear the edge before you feel it.",
    ],
    languages: "Ladin, Italian, German, English",
    offer: { title: "Technique day with video", unit: "day", price: 390, group: "Up to four people" },
    maxPeople: 4,
    day: [
      { time: "08:20", text: "Edges checked in the ski room, first lift" },
      { time: "09:00", text: "Two runs on film, no advice yet" },
      { time: "10:30", text: "Drills on an empty red slope" },
      { time: "13:00", text: "Lunch, and the films side by side" },
      { time: "14:00", text: "The same two runs, filmed again" },
    ],
  },
  {
    id: "nadia-comploj",
    name: "Nadia Comploj",
    first: "Nadia",
    role: "Snowboard teacher",
    badge: "Snowboard",
    nextFree: "Thu 7 Jan",
    tags: ["freeride", "kids"],
    photo: "nadia",
    focus: "object-top",
    alt: "Nadia Comploj smiling in an orange jacket with snow in her hair, holding a scratched snowboard",
    quote: "Everyone sits in the snow on day one. The view is lovely from there.",
    story: [
      "Nadia is the only one in the house who arrives sideways. She teaches first turns to children from eight and to parents who once promised themselves they would try.",
      "With riders who are past that stage she looks for soft snow between the trees close to the lifts. Her own board has more scratches than paint, and she knows the story of each one.",
    ],
    languages: "Ladin, Italian, German, English",
    offer: { title: "Private snowboard morning", unit: "morning", price: 210, group: "Up to three people, from age 8" },
    maxPeople: 3,
    day: [
      { time: "09:00", text: "Which foot goes first? A push in the snow decides" },
      { time: "09:20", text: "Gliding and stopping on the nursery slope" },
      { time: "10:30", text: "Hot chocolate and dry gloves" },
      { time: "10:50", text: "First linked turns, or first tracks for the quick ones" },
      { time: "12:30", text: "Back at the door, tired in new places" },
    ],
  },
  {
    id: "ivo-ploner",
    name: "Ivo Ploner",
    first: "Ivo",
    role: "Mountain guide, ski tours",
    badge: "Ski touring",
    nextFree: "Sat 9 Jan",
    tags: ["freeride"],
    photo: "ivo",
    focus: "object-top",
    alt: "Ivo Ploner in a snow-dusted orange jacket with a big rucksack on a steep winter slope",
    quote: "If you have earned the run, you remember every turn.",
    story: [
      "Ivo walks up what the others ride up. He is a man of few words before ten o'clock and a very good storyteller after that, especially with soup in front of him.",
      "His tours begin early, stay away from the crowds and follow the avalanche bulletin to the letter. You need solid turns off the piste and the legs for two hours uphill. He brings the skins and the patience.",
    ],
    languages: "Ladin, Italian, German, English",
    offer: { title: "First ski tour, skins included", unit: "day", price: 480, group: "Up to four people" },
    maxPeople: 4,
    day: [
      { time: "07:00", text: "Early breakfast, bulletin and route on the table" },
      { time: "07:45", text: "Transceiver check, skins on" },
      { time: "08:15", text: "Uphill at a pace where you can still talk" },
      { time: "10:45", text: "Tea at the top, jackets on" },
      { time: "11:15", text: "The run down, one at a time" },
      { time: "13:00", text: "Soup, and the long version of the story" },
    ],
  },
  {
    id: "daniel-stuffer",
    name: "Daniel Stuffer",
    first: "Daniel",
    role: "Families with mixed levels",
    badge: "Best for families",
    nextFree: "Sun 10 Jan",
    tags: ["kids", "sella-ronda"],
    photo: "daniel",
    focus: "object-top",
    alt: "Daniel Stuffer in a grey winter jacket, smiling between snowy spruces",
    quote: "The fast ones wait at the big tree. That is the whole system.",
    story: [
      "Daniel grew up as the second of five children, which is the best training there is for this job. He takes families where one skis black, one skis blue and one wants to go home.",
      "He picks slopes that split and meet again, so everyone gets their own run and nobody eats lunch alone. The loop with children is his idea of a good Thursday, as long as everyone can link their turns.",
    ],
    languages: "Ladin, Italian, German, English",
    offer: { title: "Family morning, all together", unit: "morning", price: 280, group: "Up to six people" },
    maxPeople: 6,
    day: [
      { time: "09:00", text: "Everyone shows one turn, the parents too" },
      { time: "09:30", text: "Slopes that split and meet again" },
      { time: "10:45", text: "Break. The smallest one chooses the hut" },
      { time: "11:15", text: "Parents ski ahead, children follow the leader" },
      { time: "12:45", text: "One last run in a line, slowest in front" },
    ],
  },
];

export const guideById = (id: string | undefined) => guides.find((g) => g.id === id);
