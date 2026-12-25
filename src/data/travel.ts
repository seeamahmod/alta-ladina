/** Distances to Val Gardena as listed by the valley's tourist office, checked December 2026. */
export const airports: { name: string; km: number; note: string }[] = [
  { name: "Bolzano", km: 40, note: "Smallest and closest. Regional flights, then bus or taxi." },
  { name: "Innsbruck", km: 120, note: "Over the Brenner, about two hours in light traffic." },
  { name: "Verona", km: 190, note: "Straight up the A22 motorway, about two and a half hours." },
  { name: "Bergamo", km: 270, note: "Many low-cost flights. Allow three and a half hours." },
  { name: "Venice", km: 270, note: "About three hours, most of it motorway." },
  { name: "Munich", km: 300, note: "Good for long-haul flights. Also over the Brenner." },
];

export type ModeId = "plane" | "train" | "car";

export const modes: { id: ModeId; label: string; title: string; steps: { title: string; text: string }[]; tip: string }[] = [
  {
    id: "train",
    label: "By train",
    title: "Rails to the valley, bus to the door",
    steps: [
      { title: "Take the Brenner line", text: "Long-distance trains between Munich, Innsbruck, Bolzano and Verona run along the valley of the Isarco." },
      { title: "Get off near the valley", text: "Ponte Gardena is the closest station, about 18 km away. Chiusa, Bressanone and Bolzano have more connections." },
      { title: "Bus 350 to Selva", text: "It links Bolzano, Ponte Gardena and Bressanone with Val Gardena. Check the timetable on suedtirolmobil." },
      { title: "Walk the last bit", text: "Tell us your bus and somebody comes to the stop with a sledge for the bags." },
    ],
    tip: "Many places to stay in the valley hand out a guest pass that covers local buses and most regional trains.",
  },
  {
    id: "plane",
    label: "By plane",
    title: "Land, sleep on the bus, wake up in the snow",
    steps: [
      { title: "Choose an airport", text: "Bolzano is closest. Innsbruck and Verona usually have more flights. The table below has the distances." },
      { title: "Book the transfer early", text: "Shared buses and shuttles run from most airports to the valley in winter. Saturdays fill up first." },
      { title: "Allow time on Saturdays", text: "Half of Europe changes chalets that day. A morning landing saves you an hour." },
    ],
    tip: "Skis travel badly and cost extra. Ours are fitted at the door the evening you arrive.",
  },
  {
    id: "car",
    label: "By car",
    title: "Drive up once, then forget the car",
    steps: [
      { title: "Follow the A22", text: "From the north leave the Brenner motorway at Chiusa/Val Gardena. From the south leave at Bolzano Nord and drive past Ponte Gardena." },
      { title: "Fit winter tyres", text: "On the A22 between Brennero and Affi winter equipment is compulsory from 15 November to 15 April. Elsewhere in South Tyrol you need it whenever the road is snowy or icy." },
      { title: "Leave it in our garage", text: "One space per room, no charge. Most guests see their car again on the last day." },
    ],
    tip: "The Lueg bridge on the Austrian side of the Brenner is being rebuilt and often has one lane each way. Check the traffic before you set off.",
  },
];
