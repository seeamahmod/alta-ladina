export type NavItem = { label: string; to: string };

export const mainNav: NavItem[] = [
  { label: "Rooms", to: "/rooms" },
  { label: "Sella Ronda", to: "/sella-ronda" },
  { label: "Ski school", to: "/ski-school" },
  { label: "Packages", to: "/packages" },
  { label: "Journal", to: "/journal" },
];

export const moreNav: NavItem[] = [
  { label: "The lodge", to: "/lodge" },
  { label: "Dining", to: "/dining" },
  { label: "Guest stories", to: "/reviews" },
  { label: "Getting here", to: "/getting-here" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
];

export const footerColumns: { title: string; links: NavItem[] }[] = [
  {
    title: "Lodge",
    links: [
      { label: "Rooms", to: "/rooms" },
      { label: "Ski school", to: "/ski-school" },
      { label: "Packages", to: "/packages" },
      { label: "Journal", to: "/journal" },
    ],
  },
  {
    title: "Visit",
    links: [
      { label: "Strada Ciampinoi 12", to: "/getting-here#village" },
      { label: "39048 Selva, Val Gardena", to: "/getting-here#village" },
      { label: "Getting here", to: "/getting-here" },
    ],
  },
  {
    title: "Follow",
    links: [
      { label: "Instagram", to: "/contact#follow" },
      { label: "Facebook", to: "/contact#follow" },
      { label: "Newsletter", to: "/contact#newsletter" },
    ],
  },
];

/** Shown as in the design. Both are invented, so they lead to the contact page. */
export const email = "ciao@altaladina.it";
export const phone = "+39 0471 795 214";
