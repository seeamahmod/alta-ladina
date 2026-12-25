import { Photo } from "../components/Photo";
import { Button, Eyebrow } from "../components/ui";

/** Closing photo card. The cold morning tint lifts and the rock turns rose as it scrolls in. */
export const FirstTracks = ({ section }: { section?: string }) => (
  <section data-section={section} aria-labelledby="first-tracks" className="pb-2 md:pb-4">
    <div data-parallax-img="0.9" className="inset-card flex flex-col items-center justify-center gap-8 px-5 py-20 text-center text-white lg:py-30 min-[1600px]:min-h-[min(36vw,820px)]">
      <Photo name="first-tracks" alt="Single ski track winding over untouched snow towards rose-lit Dolomites" sizes="(min-width: 768px) 100vw, 230vw" className="object-[70%_100%] md:object-bottom min-[1600px]:object-[50%_55%]" />
      <span data-thaw aria-hidden="true" className="thaw" />
      <div aria-hidden="true" className="absolute inset-0 bg-ink/32" />
      <Eyebrow className="relative">Winter 2026 / 27</Eyebrow>
      <h2 id="first-tracks" data-split className="t-cta relative max-w-[7.3em]">
        First tracks start at our door.
      </h2>
      <Button to="/book" tone="light" className="relative">
        Check availability
      </Button>
    </div>
  </section>
);
