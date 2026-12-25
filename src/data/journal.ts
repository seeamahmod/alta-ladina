import type { PhotoName } from "./photos";

export type Block = { h?: string; p?: string; list?: string[]; quote?: string; table?: { head: string[]; rows: string[][] } };

export type Article = {
  slug: string;
  title: string;
  kicker: string;
  intro: string;
  date: string;
  iso: string;
  minutes: number;
  author: string;
  photo: PhotoName;
  alt: string;
  /** Part of the photo to keep in the wide crop */
  focus: string;
  /** Shape of the frame on wide pages. Tall photos need a tall frame, or a head goes missing. */
  frame: "aspect-[5/4]" | "aspect-[4/5]";
  body: Block[];
  link: { label: string; to: string };
};

export const articles: Article[] = [
  {
    slug: "which-way-round-the-sella-ronda",
    title: "Which way round the Sella Ronda?",
    kicker: "Skiing",
    intro: "Orange or green, clockwise or not. We have skied both more times than is healthy, and here is what we tell guests at breakfast.",
    date: "12 December 2026",
    iso: "2026-12-12",
    minutes: 4,
    author: "Matthias Demetz",
    photo: "pair",
    alt: "Two skiers in red and blue jackets carving side by side past pine trees",
    focus: "object-[50%_62%]",
    frame: "aspect-[5/4]",
    body: [
      { p: "The Sella Ronda is a circle of lifts and pistes around the Sella massif. It crosses four passes and touches four valleys, and one Dolomiti Superski pass covers all of it. You can ski it in either direction on the same day, and both are signed the whole way." },
      { h: "The short answer" },
      { p: "First time, good legs, early start: go orange. Mixed group, or somebody who is a little nervous: go green, which most people find slightly easier." },
      { h: "Orange, clockwise" },
      { p: "From Selva you take the Dantercepies lift and start with Passo Gardena. Then comes Corvara, Passo Campolongo and Arabba, then Passo Pordoi and Passo Sella. The reward is at the end: a long run past Plan de Gralba and down into Selva." },
      { h: "Green, counterclockwise" },
      { p: "You go up from Ciampinoi, across to Plan de Gralba and over Passo Sella first. Passo Gardena is the last pass, and from the top it is downhill all the way to our door. If you like to have the big views before coffee, this is your side." },
      { table: { head: ["", "Orange", "Green"], rows: [["Direction", "Clockwise", "Counterclockwise"], ["First lift from Selva", "Dantercepies", "Ciampinoi"], ["First pass", "Passo Gardena", "Passo Sella"], ["Last pass", "Passo Sella", "Passo Gardena"]] } },
      { h: "How long is it, really?" },
      { p: "It depends on who measures. The tourist office says 44 km, of which 23 km are on skis and the rest on lifts. Others round it to 40. Either way it is a full day: about six hours with lift rides and pauses." },
      { h: "Three rules we do not bend" },
      { list: ["Start before ten. Earlier in the school holidays.", "Be over the last pass by 15:30. Lifts close, and a taxi around the Sella is a long and quiet ride.", "Look at the wind before you go. In strong gusts lifts shut and the loop can break anywhere."] },
      { quote: "If you are behind at lunch, turn around. The mountain will not mind." },
    ],
    link: { label: "Plan your day on the loop", to: "/sella-ronda#planner" },
  },
  {
    slug: "enrosadira",
    title: "Enrosadira: why the Dolomites turn pink",
    kicker: "Mountains",
    intro: "It lasts a few minutes, it happens at both ends of the day, and there is a Ladin word for it.",
    date: "4 December 2026",
    iso: "2026-12-04",
    minutes: 3,
    author: "Giulia Senoner",
    photo: "alpenglow",
    alt: "Two skiers sitting in the snow while the rock walls glow deep red",
    focus: "object-[50%_40%]",
    frame: "aspect-[5/4]",
    body: [
      { p: "On clear evenings the pale rock above the valley turns yellow, then orange, then a deep rose, and then it is over. In Ladin we call it enrosadira. The word means something like turning pink." },
      { h: "What the light does" },
      { p: "When the sun is close to the horizon its light takes a long way through the air. Much of the blue is scattered on that journey and the warm colours are left. They land on rock that is very pale to begin with, so the colour shows." },
      { p: "That rock is dolomite, a mineral of calcium and magnesium carbonate. The mountains took their name from it, and it took its own from the French geologist Déodat de Dolomieu." },
      { h: "What the king did" },
      { p: "The older explanation is better. King Laurin, a dwarf king, had a garden of roses high on the Rosengarten. When he was taken prisoner he cursed the roses so that nobody should see them again, by day or by night. He forgot about dawn and dusk. So for a few minutes, twice a day, they are back." },
      { quote: "He forgot about dusk. I think about that every time." },
      { h: "Where to stand" },
      { list: ["Look at walls that face west in the evening and east in the morning.", "Be outside before sunset, not at sunset. The best colour comes near the end and goes fast.", "Clear, dry, cold days work best. Thin cloud high up can make it better still.", "From the lodge, the window seat in the sauna is a fair choice."] },
    ],
    link: { label: "See the sauna and its window", to: "/lodge#sauna" },
  },
  {
    slug: "first-week-on-skis-with-children",
    title: "A first week on skis with children",
    kicker: "Families",
    intro: "What to pack, what to skip and why the third morning is the one that matters.",
    date: "26 November 2026",
    iso: "2026-11-26",
    minutes: 4,
    author: "Elena Runggaldier",
    photo: "kids-lesson",
    alt: "Small child with a white helmet and orange jacket on skis next to a teacher",
    focus: "object-top",
    frame: "aspect-[4/5]",
    body: [
      { p: "I have taught a lot of four and five year olds. Nearly all of them cry once, usually on day two, and nearly all of them refuse to go home on day six. Here is what helps in between." },
      { h: "Before you leave" },
      { list: ["Gloves with a long cuff, and a second pair. Wet hands end more lessons than tired legs.", "One thin layer less than you think. Children who ski hard get hot.", "Goggles rather than sunglasses.", "No new boots. Rent them, so they can be swapped the same day."] },
      { h: "Helmets are not a discussion" },
      { p: "In Italy everybody on the slopes wears one, children and adults, on skis, snowboards and sledges. It has been the law for all ages since the 2025/26 winter. It makes the morning easier: nobody has to argue." },
      { p: "Third-party liability insurance is compulsory too, and that includes the small ones. Look at your home or travel policy, or add it when you buy the ski pass." },
      { h: "The shape of the week" },
      { table: { head: ["Day", "What usually happens"], rows: [["1", "Walking, sliding, falling. Lots of laughing."], ["2", "Tired and cross. This is normal. Go anyway, but stop early."], ["3", "Something clicks. They stop on purpose for the first time."], ["4", "First real lift."], ["5", "They want to go faster than you."]] } },
      { h: "Mornings only" },
      { p: "Two or three hours are enough. In the afternoon the snow is soft, the slope is full and small legs are done. That is what sledges, cake and the kids club are for." },
      { quote: "Do not ask how the lesson was. Ask what was the funniest fall." },
      { h: "What about the pass?" },
      { p: "On the nursery slope a small child often needs no big pass at all. Dolomiti Superski has free and reduced passes that depend on the year of birth and on a paying parent, so bring an ID and check the current rules before you buy." },
    ],
    link: { label: "Look at the Family Week", to: "/packages/family-week" },
  },
  {
    slug: "ladin-at-breakfast",
    title: "Ten words of Ladin for breakfast",
    kicker: "The valley",
    intro: "You will hear three languages before your coffee is cold. One of them is older than the other two up here.",
    date: "14 November 2026",
    iso: "2026-11-14",
    minutes: 3,
    author: "The Demetz family",
    photo: "breakfast",
    alt: "Rye bread and orange juice on a sunny wooden table",
    focus: "object-[50%_64%]",
    frame: "aspect-[5/4]",
    body: [
      { p: "Val Gardena is one of five valleys around the Sella where people speak Ladin, a Romance language with roots in the Latin that came over the mountains with the Romans. About 30,000 people use it today. In our valley the variety is called gherdëina." },
      { p: "Street signs come in three languages. So do most arguments at our table. Italian and German are everyday languages as well, and nobody will expect Ladin from you. That is exactly why it works so well when you try." },
      { h: "Say it at the counter" },
      { table: { head: ["Ladin", "English"], rows: [["Bon di", "Good morning"], ["Bona sëira", "Good evening"], ["De gra", "Thank you"], ["Prëibel", "Please"], ["A se udëi", "Goodbye"]] } },
      { h: "Read it on the map" },
      { table: { head: ["Ladin", "On your ski map"], rows: [["Sëlva", "Selva"], ["Gherdëina", "Val Gardena"], ["Jëuf de Frea", "Passo Gardena"], ["Jëuf de Sela", "Passo Sella"]] } },
      { h: "And one for the evening" },
      { p: "Enrosadira, for the minutes when the rock turns pink. That makes ten." },
      { quote: "Say de gra once and the bread basket comes back full." },
    ],
    link: { label: "See what is on the table", to: "/dining" },
  },
  {
    slug: "carvers-of-val-gardena",
    title: "The carvers of Val Gardena",
    kicker: "The valley",
    intro: "Long before the first ski lift, winter here meant a bench, a knife and a block of pine.",
    date: "2 November 2026",
    iso: "2026-11-02",
    minutes: 3,
    author: "The Demetz family",
    photo: "carver",
    alt: "Grey-haired woodcarver working at a bench covered in shavings",
    focus: "object-[50%_30%]",
    frame: "aspect-[5/4]",
    body: [
      { p: "Farms up here sleep under snow for months. People used the time to carve spoons, bowls and tools, and at some point in the 17th century some of them became very good at it." },
      { h: "Saints first" },
      { p: "The early carvers of Ortisei made saints, altars and crib figures. In the 19th century their work was shipped to churches all over the world. A good part of the valley lived from it." },
      { h: "Then dolls" },
      { p: "Next to the saints came toys. Simple jointed wooden dolls from the valley were sold across Europe and America in the 19th century. The trade faded after the First World War, but you still meet the dolls in museums, and on one shelf in our stube." },
      { h: "Where to see it today" },
      { list: ["The Museum Gherdëina in Ortisei shows the old work, dolls included.", "Workshops along the valley still sell figures cut by hand. Ask to look at the back: that is where you see the knife.", "The panels in our Stube Doubles. Run a finger along the leaves, that is allowed."] },
      { quote: "Machine work is smooth everywhere. A hand gets tired on the left side." },
      { p: "On Wednesday afternoons the kids club has its own carving hour, with soft wood and blunt knives. Most of the animals come out as bears." },
    ],
    link: { label: "Meet the Stube Double", to: "/rooms/stube-double" },
  },
];

export const articleBySlug = (slug: string | undefined) => articles.find((a) => a.slug === slug);
