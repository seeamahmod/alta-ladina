export type LegalPage = { path: string; title: string; intro: string; sections: { title: string; text: string[] }[] };

export const legalPages: LegalPage[] = [
  {
    path: "privacy",
    title: "Privacy",
    intro: "The short version: this site keeps nothing about you.",
    sections: [
      { title: "Forms", text: ["The booking, contact and newsletter forms check what you type in your own browser and answer on the page. Nothing is sent to a server and nothing is stored. When you close the page, it is gone."] },
      { title: "Cookies and tracking", text: ["There are no cookies, no analytics, no advertising and no embedded content from other companies. That is why you did not see a cookie banner."] },
      { title: "Hosting", text: ["The pages are served by a hosting company. Like every web server, it may process technical data such as your IP address for a short time, to deliver the page and to keep the service safe."] },
      { title: "Fonts, photos and links", text: ["Fonts and photos come from this site itself. All links stay on this site."] },
      { title: "Your rights", text: ["Under the GDPR you may ask any website what it holds about you and have it corrected or deleted. Here there is nothing to ask for, because we do not collect it."] },
    ],
  },
  {
    path: "imprint",
    title: "Imprint",
    intro: "Who made this site, and what is real about it.",
    sections: [
      { title: "A concept", text: ["Alta Ladina is a design concept. There is no lodge of this name behind the site, no company, and no rooms to book. The Demetz family, the guides, the guests, their reviews, all prices and all dates are invented."] },
      { title: "Design and development", text: ["Designed and developed by ZynexLab."] },
      { title: "What is real", text: ["The mountains, the passes and the village are real. General information about the Sella Ronda, ski rules and travel was checked in December 2026 against the pages of the Val Gardena tourist office, Dolomiti Superski and South Tyrol's tourism board. Rules, lift times and prices change, so please check with them before you travel."] },
      { title: "Address, phone and email", text: ["The address, phone number and email address on this site belong to the design. Please do not write or call. They lead to the contact page instead."] },
      { title: "Photos", text: ["The photos come from the design file and from Lummi. They show the mood of the place, not a real house or real people."] },
    ],
  },
];
