import type { PackageId } from "./packages";

export type Review = { title: string; text: string; name: string; initials: string; from: string; package: PackageId; when: string };

export const reviews: Review[] = [
  { title: "The kids cried when we left.", text: "Matthias had both of ours on the Sella Ronda by day four. We rebooked before checkout.", name: "Sophie Hartley", initials: "SH", from: "London", package: "family-week", when: "February 2026" },
  { title: "Gondola in two minutes.", text: "No car, no shuttle, no queue. Warm boots every morning and the sauna ready at four.", name: "Jonas Weber", initials: "JW", from: "Munich", package: "sella-classic", when: "January 2026" },
  { title: "Best powder day of my life.", text: "Giulia found untouched snow off Passo Gardena when the whole valley was tracked out.", name: "Anna Kowalska", initials: "AK", from: "Kraków", package: "guided-powder", when: "March 2026" },
  { title: "Dinner alone is worth the trip.", text: "We came for the skiing and talked about the dumplings all the way home. The spinach ones. Order the spinach ones.", name: "Marta Lindqvist", initials: "ML", from: "Gothenburg", package: "sella-classic", when: "December 2025" },
  { title: "My son asked for Elena all summer.", text: "He was five and scared of the lift. On Thursday he waved at us from it.", name: "Thomas Brandt", initials: "TB", from: "Hamburg", package: "family-week", when: "March 2026" },
  { title: "She turned us around, and she was right.", text: "Second day, the slope looked perfect. Giulia dug a pit, shook her head and took us somewhere better.", name: "Pierre Lacroix", initials: "PL", from: "Lyon", package: "guided-powder", when: "January 2026" },
  { title: "Nobody carried a ski. Not once.", text: "Three children, one grandmother, zero arguments in the car park, because we never saw a car park.", name: "Aoife Brennan", initials: "AB", from: "Dublin", package: "family-week", when: "January 2026" },
  { title: "We watched the wall turn pink.", text: "Fifteen minutes on the balcony, nobody said a word. Then somebody opened the wine.", name: "Daan Visser", initials: "DV", from: "Utrecht", package: "sella-classic", when: "February 2026" },
];
