import type { PhotoName } from "./photos";

export const heroTags = ["Ski in, ski out", "Private guides", "Sauna and stube"];

export const stats = [
  { value: "1,200 km", label: "of linked pistes on one pass" },
  { value: "40 km", label: "on the Sella Ronda loop" },
  { value: "180 m", label: "from our door to the gondola" },
  { value: "24", label: "rooms and four family suites" },
];

/** `rose` is the strength of the evening light on each photo. */
export const day: { time: string; title: string; photo: PhotoName; alt: string; pass: string; rose: number }[] = [
  { time: "08:30", title: "First lift at Ciampinoi", photo: "first-lift", alt: "Gondola cabins climbing past larches at sunrise", pass: "Passo Sella", rose: 0.1 },
  { time: "11:00", title: "Below the Sella towers", photo: "sella-towers", alt: "Skier turning on a groomed piste below the Sella towers", pass: "Passo Pordoi", rose: 0 },
  { time: "13:00", title: "Lunch at Rifugio Comici", photo: "hut-lunch", alt: "Dumplings, polenta with stew, strudel and red wine on a hut terrace", pass: "Passo Campolongo", rose: 0.2 },
  { time: "16:30", title: "Alpenglow, then sauna", photo: "alpenglow", alt: "Two skiers sitting in the snow, watching the mountains glow red", pass: "Passo Gardena", rose: 0.75 },
];

export const features = [
  { title: "Heated ski room", text: "Boots warm by 07:30.", to: "/lodge#ski-room" },
  { title: "Sauna and stube", text: "Open 15:00 to 21:00.", to: "/lodge#sauna" },
  { title: "Ladin dinners", text: "Five courses, local farms.", to: "/dining" },
  { title: "Kids club", text: "Afternoons, ages 4 to 10.", to: "/lodge#kids-club" },
  { title: "Shuttle to Plan de Gralba", text: "Every 20 minutes.", to: "/getting-here#village" },
  { title: "Rental on site", text: "Skis fitted at the door.", to: "/lodge#ski-room" },
];

export const steps = [
  { tag: "2 min", title: "Pick your week", text: "Choose dates and a room. Prices update live." },
  { tag: "Optional", title: "Add your guide", text: "Mornings for kids or full Sella Ronda days." },
  { tag: "Day 1", title: "Arrive and ski", text: "Passes and rentals wait in your ski room." },
];
