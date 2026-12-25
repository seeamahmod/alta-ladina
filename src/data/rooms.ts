import type { PhotoName } from "./photos";

export type RoomId = "larch-suite" | "family-suite" | "stube-double";

export type Room = {
  id: RoomId;
  name: string;
  sleeps: number;
  size: number;
  feature: string;
  /** Lowest nightly rate for the whole room, breakfast included */
  price: number;
  badge?: string;
  count: string;
  photos: { name: PhotoName; alt: string }[];
  line: string;
  story: string[];
  beds: string;
  facts: { label: string; value: string }[];
  goodFor: string;
};

export const rooms: Room[] = [
  {
    id: "larch-suite",
    name: "Larch Suite",
    sleeps: 2,
    size: 42,
    feature: "Sassolungo view",
    price: 390,
    badge: "Most booked",
    count: "Ten in the house",
    photos: [
      { name: "larch-suite", alt: "Larch Suite with a wide window onto the snowy peaks and a rust wool blanket on the bed" },
      { name: "bathroom", alt: "Walk-in shower in pale stone with folded towels on a wooden bench" },
      { name: "towels", alt: "Linen towels, oils and a lit candle on a side table" },
    ],
    line: "One big window, one big mountain, and a bench built to sit and look at both.",
    story: [
      "We planed the walls from larch felled on the family's own slope. It smells sweet for the first few winters and turns the colour of honey after that.",
      "The bed faces the window. Most guests leave the curtains open, because the first light on the Sassolungo beats any alarm clock.",
    ],
    beds: "King bed, or two singles on request",
    facts: [
      { label: "Bathroom", value: "Walk-in stone shower, separate toilet" },
      { label: "Floor", value: "Second and third" },
      { label: "Outside", value: "South-west window seat" },
    ],
    goodFor: "Couples, and anyone who came for the view",
  },
  {
    id: "family-suite",
    name: "Family Suite",
    sleeps: 5,
    size: 64,
    feature: "Bunk room",
    price: 520,
    count: "Four in the house",
    photos: [
      { name: "family-suite", alt: "Family Suite with built-in wooden bunks, a sheepskin rug and mountains in the window" },
      { name: "toys", alt: "Wooden toy train and houses on the floor of the play corner" },
      { name: "bathroom", alt: "Stone shower room with towels on a wooden bench" },
    ],
    line: "Bunks for the children, a door that closes, and a real bed for you.",
    story: [
      "The bunks are built into the wall like a ship's cabin, with a reading lamp and a small shelf each. Every child gets a hook for a helmet.",
      "A sliding door separates the two rooms, so one half can sleep while the other half plays cards.",
    ],
    beds: "King bed, two bunks and one pull-out single",
    facts: [
      { label: "Bathroom", value: "Shower, bath and two basins" },
      { label: "Floor", value: "First, next to the kids club stairs" },
      { label: "Extras", value: "Cot, step stool and night light on request" },
    ],
    goodFor: "Two adults with up to three children",
  },
  {
    id: "stube-double",
    name: "Stube Double",
    sleeps: 2,
    size: 28,
    feature: "Balcony",
    price: 290,
    count: "Fourteen in the house",
    photos: [
      { name: "stube-double", alt: "Stube Double with carved pine panelling and a balcony door open to the village" },
      { name: "breakfast", alt: "Rye bread and orange juice on a sunny wooden table" },
      { name: "carving", alt: "Hand carving a leaf pattern into a wooden panel" },
    ],
    line: "The oldest rooms in the house, with carved pine and the church bells at seven.",
    story: [
      "These are the rooms the first guests slept in. The panels are original, and the leaf pattern above the bed was cut by a carver from down the valley.",
      "The balcony looks over the village roofs. It fits two chairs, two pairs of boots and one pot of coffee.",
    ],
    beds: "Queen bed",
    facts: [
      { label: "Bathroom", value: "Shower" },
      { label: "Floor", value: "First and second, village side" },
      { label: "Outside", value: "Private balcony" },
    ],
    goodFor: "Two people who are mostly out skiing",
  },
];

export const roomById = (id: string | undefined) => rooms.find((r) => r.id === id);

export const everyRoom = [
  "Breakfast from 07:00",
  "Sauna, every day 15:00 to 21:00",
  "A heated boot place each in the ski room",
  "Wool blankets and robes",
  "Shuttle to Plan de Gralba",
  "Free cot for babies",
];
