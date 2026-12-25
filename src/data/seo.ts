import { articles } from "./journal";
import { faqGroups } from "./faq";
import { guides } from "./guides";
import { packages } from "./packages";
import { rooms } from "./rooms";

export const site = {
  name: "Alta Ladina",
  lang: "en",
  dir: "ltr" as "ltr" | "rtl",
  locale: "en_GB",
  /** 1200x630 share image in /public */
  image: "/og.jpg",
};

export type PageMeta = {
  path: string;
  /** Unique, 30 to 60 characters, main keyword first */
  title: string;
  /** Unique, 110 to 160 characters */
  description: string;
  noindex?: boolean;
  /** Extra JSON-LD objects (FAQPage, Article, Service). Breadcrumbs are added automatically. */
  jsonLd?: object[];
};

const list = (name: string, items: string[]) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name,
  itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item })),
});

const roomText: Record<string, string> = {
  "larch-suite": "Larch Suite for two in Selva di Val Gardena: 42 m², a king bed facing the Sassolungo, a stone shower and breakfast included. From 390 euro a night.",
  "family-suite": "Family Suite for five in Selva di Val Gardena: 64 m² with a separate bunk room, a bath and the kids club downstairs. From 520 euro a night.",
  "stube-double": "Stube Double in Selva di Val Gardena: 28 m² of carved pine, a queen bed and a balcony over the village roofs. From 290 euro a night with breakfast.",
  "gable-loft": "Gable Loft for four in Selva di Val Gardena: 52 m² under a pitched pine ceiling, two double beds and an arched window. From 460 euro a night.",
  "swallows-nest": "Swallow's Nest for two in Selva di Val Gardena: a snug 22 m² under the roof with pine walls and a patchwork quilt. From 250 euro a night with breakfast.",
  "forest-nook": "Forest Nook for two in Selva di Val Gardena: a bed built into the window with snowy trees behind the glass and its own door. From 330 euro a night.",
  "alcove-twin": "Alcove Twin in Selva di Val Gardena: two single beds end to end in a larch alcove, each with its own lamp. 24 m², from 270 euro a night with breakfast.",
  "pine-single": "Pine Single for solo skiers in Selva di Val Gardena: 16 m² of pine, a corner bed and a window with morning sun. From 190 euro a night with breakfast.",
};
const guideText: Record<string, string> = {
  "matthias-demetz": "Ski the Sella Ronda with Matthias Demetz, head of our ski school for families and first loops. See how a day with him runs and what a private day costs.",
  "giulia-senoner": "Freeride in the Dolomites with Giulia Senoner, IFMGA guide. Groups of four at most, avalanche kit included, and a plan that follows the morning bulletin.",
  "elena-runggaldier": "Kids and first timers learn to ski with Elena Runggaldier in Val Gardena. Small morning groups from age four, hot chocolate break and plenty of patience.",
  "rosa-insam": "Back on skis after a break: slow, friendly mornings with Rosa Insam in Val Gardena. Groups of three at most, wide blue runs and 49 winters of experience.",
  "elias-mussner": "Carving and technique with Elias Mussner in Val Gardena: a full day for up to four with video, drills on quiet red runs and one correction at a time.",
  "nadia-comploj": "Learn to snowboard in Val Gardena with Nadia Comploj. Private mornings for up to three, from age eight, plus soft snow near the lifts for riders.",
  "ivo-ploner": "First ski tour in the Dolomites with mountain guide Ivo Ploner: skins included, four people at most, an early start and soup after the run down.",
  "daniel-stuffer": "Ski as a family in Val Gardena with Daniel Stuffer. Mornings for up to six people with mixed levels, on slopes that split and meet again at the lift.",
};
const packageText: Record<string, string> = {
  "sella-classic": "Sella Classic: a Larch Suite with half board and a Dolomiti Superski pass for two adults, for seven or three nights. See the days and what is included.",
  "family-week": "Family Week in Val Gardena: suite with bunk room, kids ski school every morning, night sledging and passes for two adults. For seven or three nights.",
  "guided-powder": "Guided Powder: off-piste days with an IFMGA guide in the Dolomites, avalanche kit, hut lunches and a Larch Suite. For seven or three nights in winter.",
};

/** One entry per real URL, detail pages included. The build pre-renders each one and lists it in the sitemap. */
const topics: PageMeta[] = [
  { path: "/", title: "Ski lodge in Selva di Val Gardena", description: "Family ski lodge in Selva di Val Gardena, 180 metres from the gondola. Larch rooms, private guides, sauna and stube, and the Sella Ronda from the door." },
  { path: "/rooms", title: "Rooms and suites in Selva Gardena", description: "Compare eight room types, from the Pine Single to the Family Suite with bunk room. Filter by number of guests and see sizes, views and nightly prices.", jsonLd: [list("Rooms at Alta Ladina", rooms.map((r) => r.name))] },
  ...rooms.map((r) => ({ path: `/rooms/${r.id}`, title: `${r.name} in Val Gardena, sleeps ${r.sleeps}`, description: roomText[r.id] })),
  { path: "/sella-ronda", title: "Sella Ronda guide: map, passes, timing", description: "Ski the Sella Ronda in either direction: a simple loop map, the four passes with their altitudes, honest timing and a planner for your day from Selva." },
  { path: "/ski-school", title: "Ski school and guides, Val Gardena", description: "Private guides and small ski classes in Selva di Val Gardena. Choose from eight guides for kids, freeride or the Sella Ronda, with prices and how a morning works." },
  ...guides.map((g) => ({ path: `/ski-school/${g.id}`, title: `${g.name}, ski guide Val Gardena`, description: guideText[g.id] })),
  { path: "/packages", title: "Ski packages with Superski pass", description: "Three ski packages in the Dolomites with the Superski pass included: Sella Classic, Family Week and Guided Powder. Compare prices for 7 and 3 nights.", jsonLd: [list("Ski packages at Alta Ladina", packages.map((p) => p.name))] },
  ...packages.map((p) => ({ path: `/packages/${p.id}`, title: `${p.name}, Dolomites ski package`, description: packageText[p.id] })),
  { path: "/book", title: "Check availability and prices", description: "Pick your week, a room or package and a guide, and watch the price update as you go. Winter 2026/27, arrivals on Saturdays and Wednesdays. Demo only." },
  { path: "/lodge", title: "The lodge: sauna, stube, kids club", description: "Four generations of one family below the Sella. The story of the house, the sauna with its big window, the heated ski room and the afternoon kids club." },
  { path: "/dining", title: "Ladin dinners and breakfast in Selva", description: "Five courses with Ladin roots: barley soup, spinach crafuncins and strudel. See a sample menu, meal times and how the kitchen looks after allergies." },
  { path: "/journal", title: "Journal: skiing and Ladin life", description: "Short reads from the lodge: which way round the Sella Ronda, why the rock turns pink, first weeks on skis with children and a few words of Ladin." },
  ...articles.map((a) => ({
    path: `/journal/${a.slug}`,
    title: a.title,
    description: articleText(a.slug),
    jsonLd: [{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.intro, datePublished: a.iso, articleSection: a.kicker, author: { "@type": "Organization", name: "Alta Ladina" } }],
  })),
  { path: "/getting-here", title: "Getting to Selva di Val Gardena", description: "How to reach Selva di Val Gardena by train, plane or car: nearest stations and airports with distances, bus 350, winter tyre rules and Saturday traffic." },
  { path: "/reviews", title: "Guest stories from the lodge", description: "Guests on powder days, first lifts and dumplings. Read stories from families, couples and freeriders, sorted by the package they stayed with." },
  { path: "/faq", title: "Ski holiday questions answered", description: "Helmet and insurance rules in Italy, the best weeks to ski Val Gardena, local tax, passes, kids club ages, allergies and dogs. Short, clear answers.", jsonLd: [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqGroups.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }] },
  { path: "/contact", title: "Contact the lodge and newsletter", description: "Ask the family about rooms, guides or getting here, and find the newsletter. The form shows how it would work, but this concept site sends nothing." },
  { path: "/privacy", title: "Privacy: nothing is collected", description: "This website has no cookies, no tracking and no server behind its forms. Read in two minutes what happens to what you type, and what does not." },
  { path: "/imprint", title: "Imprint and concept notice", description: "Alta Ladina is a concept website designed and developed by ZynexLab. Read what is invented, what is real and where the travel facts were checked." },
];

/** The browser tab always starts with the site name. */
const named = (page: PageMeta): PageMeta => ({ ...page, title: `${site.name} | ${page.title}` });

export const pages = topics.map(named);

function articleText(slug: string) {
  return {
    "which-way-round-the-sella-ronda": "Orange or green, clockwise or counterclockwise: how the two directions of the Sella Ronda differ from Selva, how long it takes and when to turn back.",
    enrosadira: "Enrosadira is the Ladin word for the minutes when the Dolomites glow pink. The light, the rock, the legend of King Laurin and where to stand to see it.",
    "first-week-on-skis-with-children": "What to pack, how a first ski week usually goes day by day, and the Italian rules on helmets and insurance. Notes for parents from a children's ski teacher.",
    "ladin-at-breakfast": "Ladin is spoken by about 30,000 people in the valleys around the Sella. Ten useful words for your ski week in Val Gardena, from good morning to thank you.",
    "carvers-of-val-gardena": "How Val Gardena became a valley of woodcarvers: saints and altars in the 17th century, wooden dolls in the 19th, and where to see hand carving today.",
  }[slug]!;
}

export const notFound = named({
  path: "/404",
  title: "Page not found",
  description: "This page does not exist or has moved.",
  noindex: true,
});

export const metaFor = (pathname: string) => pages.find((p) => p.path === (pathname.replace(/\/+$/, "") || "/")) ?? notFound;
