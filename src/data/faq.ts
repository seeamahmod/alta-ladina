export type Faq = { q: string; a: string };

/** The five questions on the home page, in the design's order */
export const homeFaq: Faq[] = [
  { q: "Is the Sella Ronda hard for intermediate skiers?", a: "Mostly red and blue runs, 40 km in a loop. A confident intermediate finishes in five to six hours with lunch." },
  { q: "When is the best time to ski Val Gardena?", a: "January for quiet slopes and cold snow, March for long sunny days. Christmas and the February school holidays are the busiest weeks." },
  { q: "Can we walk to the gondola with kids?", a: "Yes. It is 180 metres from the door, on a cleared path. We also have small sledges by the entrance for tired legs." },
  { q: "Is the Superski pass in every package?", a: "Yes, for both adults. Children's passes depend on their year of birth, so we work those out with you before you arrive." },
  { q: "Do you have ski rental on site?", a: "Yes. Skis, boots, poles and helmets are fitted at the door the evening before, and swapped any time if something pinches." },
];

export const faqGroups: { id: string; title: string; items: Faq[] }[] = [
  { id: "skiing", title: "Skiing", items: homeFaq },
  {
    id: "rules",
    title: "Rules on the slopes",
    items: [
      { q: "Do adults need a helmet in Italy?", a: "Yes. Since the 2025/26 winter a certified helmet is compulsory for skiers, snowboarders and sledgers of every age. You can rent one from us." },
      { q: "Do we need insurance to ski?", a: "You need third-party liability cover to ski on Italian pistes. It has been the law since January 2022. Check your travel or home policy first, or buy cover together with the ski pass." },
      { q: "What do we need to ski off-piste?", a: "Where there is a risk of avalanches, Italian law asks everyone to carry a transceiver, a shovel and a probe. Our guides bring the kit and show you how to use it." },
    ],
  },
  {
    id: "booking",
    title: "Booking and paying",
    items: [
      { q: "How do prices change through the winter?", a: "The price you see first is for a quiet week. School holidays and Christmas cost more. The booking page shows the total for your dates as you choose." },
      { q: "What is the local tax?", a: "South Tyrol charges a small tax per person and night, between 2 and 3 euro depending on the type of house. Children under 14 are exempt. You pay it at check-out, not here." },
      { q: "Can we stay fewer than seven nights?", a: "Yes. Three nights work from Wednesday or Saturday, for a room or for any package." },
      { q: "Can I really book on this site?", a: "No. Alta Ladina is a concept, so the booking page works out a price and stops there. Nothing is reserved and nothing is sent." },
    ],
  },
  {
    id: "house",
    title: "In the house",
    items: [
      { q: "What time can we arrive?", a: "Rooms are ready at 15:00. Come earlier if you like: your bags go up, your boots go on the warmer and lunch is in the stube." },
      { q: "From what age can children join the kids club?", a: "From four to ten, every afternoon. Under fours are welcome with a grown-up." },
      { q: "Can the kitchen cook for allergies?", a: "Yes. Tell us when you book and again at dinner. Our cooks bake a gluten-free bread every morning." },
      { q: "Are dogs welcome?", a: "In the Stube Doubles, yes. Not in the dining room or the sauna." },
    ],
  },
];
