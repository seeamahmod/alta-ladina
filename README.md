# Alta Ladina

Website for Alta Ladina, a family ski lodge in Selva di Val Gardena in the Dolomites, built from the Alta Ladina Figma design. It is a concept: the lodge, its people, prices and reviews are invented.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · GSAP (ScrollTrigger) · Lenis smooth scroll · Nucleo icons

## Motion

- One closed loop: a small skier dot runs around the four day cards, one pass per card, and the line closes when the section has been read. On phones the same loop sits next to the arrows and follows the swipe
- Enrosadira: each day photo starts in cold morning light and warms up when the skier reaches it, ending in rose. The closing photo thaws the same way
- Soft steam above the sauna stove
- On the Sella Ronda page the dot follows the stops on a drawn map, in either direction
- When `prefers-reduced-motion` is set, all of this is turned off

## Pages

`/` · `/rooms` · `/rooms/:id` · `/sella-ronda` · `/ski-school` · `/ski-school/:id` · `/packages` · `/packages/:id` · `/book` · `/lodge` · `/dining` · `/journal` · `/journal/:slug` · `/getting-here` · `/reviews` · `/faq` · `/contact` · `/privacy` · `/imprint`

## Good to know

- Forms check what you type and then answer on the page. Nothing is sent or stored.
- Booking prices, rates and full weeks live in `src/lib/booking.ts`. The season runs from 5 December 2026 to 3 April 2027.
- The day planner is a rough estimate (`src/data/loop.ts`), built around the official advice to cross the last pass by 15:30.
- Photos come from the Figma design, from [Lummi](https://www.lummi.ai) and, for four rooms, from [Unsplash](https://unsplash.com).

## Scripts

```bash
npm install
npm run dev
npm run build
npm run optimize:images -- <folder>  # WebP copies and the size list for the photos
```

## License

MIT © 2026 Seeam Ahmod
