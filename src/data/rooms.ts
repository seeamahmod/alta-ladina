import type { PhotoName } from "./photos";

export type RoomId = "larch-suite" | "family-suite" | "stube-double" | "gable-loft" | "swallows-nest" | "forest-nook" | "alcove-twin" | "pine-single";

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
  /** `focus` is the part of the photo to keep when the frame is narrower or wider */
  photos: { name: PhotoName; alt: string; focus?: string }[];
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
    count: "Six in the house",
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
    count: "Eight in the house",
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
  {
    id: "gable-loft",
    name: "Gable Loft",
    sleeps: 4,
    size: 52,
    feature: "Two doubles",
    price: 460,
    count: "Two in the house",
    photos: [
      { name: "gable-loft", alt: "Gable Loft with a pitched pine ceiling, an arched window and a double bed under a green throw", focus: "object-[85%_50%]" },
      { name: "bathroom", alt: "Pale stone shower with rolled towels on a wooden bench" },
      { name: "village", alt: "Snowy chalets and lanterns in the evening sun" },
    ],
    line: "The whole width of the gable, with room for four and a desk for the postcards.",
    story: [
      "Hay was stored up here until the roof was raised. The ceiling follows the beams, and the arched window sits exactly where the loading hatch used to be.",
      "Two double beds share one long room. Friends like it for the space, families like it because nobody has to sleep on a sofa.",
    ],
    beds: "King bed and a second double",
    facts: [
      { label: "Bathroom", value: "Walk-in shower and two basins" },
      { label: "Floor", value: "Third, below the ridge" },
      { label: "Extras", value: "Writing desk and an open wardrobe" },
    ],
    goodFor: "Four friends, or parents with two bigger children",
  },
  {
    id: "swallows-nest",
    name: "Swallow's Nest",
    sleeps: 2,
    size: 22,
    feature: "Under the roof",
    price: 250,
    count: "Three in the house",
    photos: [
      { name: "swallow-nest", alt: "Swallow's Nest with sloping pine walls, a patchwork quilt on the bed and a bright gable window", focus: "object-[80%_50%]" },
      { name: "towels", alt: "Linen towels beside a small tray with oils and a candle" },
      { name: "breakfast", alt: "Slice of rye bread and a glass of juice in the morning sun" },
    ],
    line: "Small, warm and pointed at the top. You hear the snow slide off the roof.",
    story: [
      "Every spring a pair of swallows builds below this window, which is how the room got its name. In winter you have the place to yourselves.",
      "The quilt was sewn in the stube over two winters. Tall guests learn within an hour where the ceiling begins.",
    ],
    beds: "Double bed, 150 cm wide",
    facts: [
      { label: "Bathroom", value: "Shower, with a skylight" },
      { label: "Floor", value: "Third, up a short wooden stair" },
      { label: "Good to know", value: "Standing height in the middle of the room" },
    ],
    goodFor: "Two people who like each other and low ceilings",
  },
  {
    id: "forest-nook",
    name: "Forest Nook",
    sleeps: 2,
    size: 26,
    feature: "Window bed",
    price: 330,
    count: "One in the house",
    photos: [
      { name: "window-cabin", alt: "Guest with a warm drink on the window bed of the Forest Nook, snowy trees right behind the glass" },
      { name: "winter-path", alt: "Snowy footpath along a wooden fence through the trees" },
      { name: "carving", alt: "Carver working on a leaf pattern in a wooden panel" },
    ],
    line: "The bed is built into the window, and the first tree is two metres away.",
    story: [
      "This was the tool shed, back when the forest needed more looking after than the guests. We kept the wall towards the trees and turned it into glass.",
      "The mattress lies on a raised platform with drawers below. On most evenings a deer walks past before dinner. We cannot promise the deer.",
    ],
    beds: "Double bed on a raised platform",
    facts: [
      { label: "Bathroom", value: "Shower" },
      { label: "Floor", value: "Ground floor, forest side" },
      { label: "Outside", value: "Own door to the winter path" },
    ],
    goodFor: "Readers, and anyone who came for the quiet",
  },
  {
    id: "alcove-twin",
    name: "Alcove Twin",
    sleeps: 2,
    size: 24,
    feature: "Twin beds",
    price: 270,
    count: "Two in the house",
    photos: [
      { name: "alcove-twin", alt: "Two single mattresses end to end in a larch alcove, each with a reading lamp and a checked cushion", focus: "object-[14%_50%]" },
      { name: "bathroom", alt: "Stone shower room with a wooden bench" },
      { name: "stube-table", alt: "Dining table in the stube laid with linen and candles" },
    ],
    line: "Two beds, end to end in one long alcove. Your own lamp, your own side.",
    story: [
      "Farmhouses used to build the beds into the wall to keep the warmth in. We borrowed the idea and gave each sleeper a lamp and a shelf.",
      "Because the beds meet at the feet, nobody climbs over anybody at six in the morning. Ski friends book this one again and again.",
    ],
    beds: "Two single beds, 90 cm wide",
    facts: [
      { label: "Bathroom", value: "Shower, separate basin" },
      { label: "Floor", value: "Second, courtyard side" },
      { label: "Extras", value: "Curtain between the beds on request" },
    ],
    goodFor: "Friends, siblings, a parent with a teenager",
  },
  {
    id: "pine-single",
    name: "Pine Single",
    sleeps: 1,
    size: 16,
    feature: "Room for one",
    price: 190,
    count: "Two in the house",
    photos: [
      { name: "pine-single", alt: "Corner bed in the Pine Single with a red coffee cup on a green blanket and snowy branches at the window", focus: "object-[50%_75%]" },
      { name: "fireplace", alt: "Fire burning in the stone fireplace of the lodge" },
      { name: "towels", alt: "Folded towels and a lit candle on a side table" },
    ],
    line: "A corner of pine, a window and nobody else's alarm clock.",
    story: [
      "People who travel alone usually get the room next to the lift. Ours get the morning sun and a window that opens onto a spruce.",
      "It is sixteen square metres, and every one of them is used. Dinner is at the long table, so alone stays a choice.",
    ],
    beds: "Single bed, 100 cm wide",
    facts: [
      { label: "Bathroom", value: "Shower" },
      { label: "Floor", value: "First, morning side" },
      { label: "Extras", value: "Fold-down desk and a hook for wet gloves" },
    ],
    goodFor: "One person with a book and a ski pass",
  },
];

/** The rooms that come after this one, starting again at the top of the list */
export const roomsAfter = (room: Room, count: number) => Array.from({ length: count }, (_, i) => rooms[(rooms.indexOf(room) + 1 + i) % rooms.length]);

export const roomById = (id: string | undefined) => rooms.find((r) => r.id === id);

export const everyRoom = [
  "Breakfast from 07:00",
  "Sauna, every day 15:00 to 21:00",
  "A heated boot place each in the ski room",
  "Wool blankets and robes",
  "Shuttle to Plan de Gralba",
  "Free cot for babies",
];
