import { Photo } from "../components/Photo";
import { Button, Eyebrow, TextLink } from "../components/ui";

export const NotFound = () => (
  <section className="pt-18 pb-2 md:pb-4 lg:pt-25">
    <div className="inset-card flex min-h-[calc(100svh-88px)] flex-col items-center justify-center gap-7 px-5 py-20 text-center text-white lg:min-h-[calc(100svh-116px)]">
      <Photo priority name="winter-path" alt="Snowy path leading into a quiet wood" sizes="100vw" className="object-[50%_60%]" />
      <div aria-hidden="true" className="absolute inset-0 bg-ink/50" />
      <Eyebrow className="relative">Page not found</Eyebrow>
      <h1 className="t-cta relative max-w-[9em]">You have left the marked piste.</h1>
      <p className="relative max-w-[400px] text-white/85">This page does not exist, or it moved while it was snowing. Follow the signs back.</p>
      <div className="relative flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
        <Button to="/" tone="light">
          Back to the lodge
        </Button>
        <TextLink to="/sella-ronda">Look at the map</TextLink>
      </div>
    </div>
  </section>
);
