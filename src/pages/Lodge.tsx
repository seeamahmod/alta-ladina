import { Photo } from "../components/Photo";
import { Steam } from "../components/Steam";
import { Eyebrow, Note, TextLink } from "../components/ui";
import { familyStory, kidsWeek, saunaRules } from "../data/lodge";

export const Lodge = () => (
  <>
    <section className="pt-18 lg:pt-25">
      <div data-parallax-img="0.9" data-first className="inset-card flex min-h-[600px] items-end px-5 py-8 text-white md:px-8 lg:min-h-[min(740px,calc(100svh-116px))] lg:py-14 desk:px-0">
        <Photo priority name="village" alt="Snowy timber chalets with lit lanterns in the last sun" sizes="(min-width: 768px) 100vw, 160vw" className="object-[60%_40%] lg:object-[60%_10%]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(23_21_26/0),rgb(23_21_26/0.1)_40%,rgb(23_21_26/0.75))]" />
        <div className="relative mx-auto flex w-full max-w-[1320px] flex-col gap-5">
          <Eyebrow>The lodge</Eyebrow>
          <h1 data-split className="t-cta max-w-[9.5em]">
            A house that has been warm since 1931.
          </h1>
        </div>
      </div>
    </section>

    <section aria-labelledby="story" className="wrap section-y grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
      <div className="flex flex-col items-start gap-6 lg:sticky lg:top-30 lg:self-start">
        <h2 id="story" data-split className="t-h2">
          Four generations, one stove.
        </h2>
        <p className="max-w-[380px] text-stone">The Demetz family has never moved further than across the yard. This is the short version. The long one comes with grappa.</p>
        <Note>The family and its history are invented for this concept.</Note>
      </div>
      <ol className="flex flex-col">
        {familyStory.map((s) => (
          <li key={s.year} data-reveal className="grid gap-x-8 gap-y-2 border-t border-line py-7 sm:grid-cols-[150px_1fr] lg:py-9">
            <span className="font-display text-[2.5rem] leading-none font-medium tracking-[-0.04em] text-clay">{s.year}</span>
            <div className="flex flex-col gap-2">
              <h3 className="t-item sm:pt-2">{s.title}</h3>
              <p className="max-w-[460px] text-stone">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>

    <section id="sauna" aria-labelledby="sauna-title" className="px-2 md:px-4">
      <div className="relative overflow-hidden rounded-[24px] bg-ink text-white md:rounded-[32px]">
        <div className="relative h-[70vw] max-h-[720px] min-h-[340px]" data-parallax-img="0.92">
          <Photo name="sauna" alt="Wooden sauna benches lit from below, with a wide window onto the valley at dusk" sizes="100vw" />
          <Steam className="right-[4%] bottom-[22%] h-1/3 w-1/3" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-ink" />
        </div>
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 pt-4 pb-12 md:px-8 lg:grid-cols-[5fr_7fr] lg:gap-20 lg:pb-20 desk:px-0">
          <div className="flex flex-col gap-5">
            <h2 id="sauna-title" data-split className="t-h2">
              The best seat faces west.
            </h2>
            <p className="max-w-[380px] text-white/75">We cut the window as wide as the wall allowed. At dusk the rock goes pink, and the room goes quiet by itself.</p>
          </div>
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {saunaRules.map((r) => (
              <li key={r.title} className="flex flex-col gap-1.5 border-t border-white/12 pt-5">
                <h3 className="t-label">{r.title}</h3>
                <p className="text-white/75">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    <section id="stube" aria-labelledby="stube-title" className="wrap section-y grid items-center gap-10 md:grid-cols-2 lg:gap-20">
      <div className="flex flex-col items-start gap-6 md:order-last">
        <h2 id="stube-title" data-split className="t-h2">
          The stube is the living room.
        </h2>
        <p className="max-w-[440px] text-stone">Every farmhouse here has one: a panelled room around a big stove, the only warm room of the house in the old days. Ours has cards, a shelf of wooden dolls and a rule that nobody eats alone unless they want to.</p>
        <TextLink to="/dining">What we cook</TextLink>
      </div>
      <div data-parallax-img="0.92" className="relative aspect-[4/4.6] overflow-hidden rounded-[24px] lg:rounded-[32px]">
        <Photo name="fireplace" alt="Open fire in a stone fireplace with candles on the hearth" sizes="(min-width: 768px) 50vw, 100vw" />
      </div>
    </section>

    <section id="kids-club" aria-labelledby="kids-title" className="bg-white">
      <div className="wrap section-y grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-20">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-5">
            <Eyebrow>Kids club, ages 4 to 10</Eyebrow>
            <h2 id="kids-title" data-split className="t-h2">
              Afternoons belong to them.
            </h2>
            <p className="max-w-[480px] text-stone">From 13:30 to 18:00, one grown-up for every six children. Drop in, stay ten minutes or stay until dinner.</p>
          </div>
          <ol data-stagger="0.07" className="flex flex-col gap-2">
            {kidsWeek.map((k) => (
              <li key={k.day} className="flex items-baseline gap-5 rounded-[20px] bg-snow px-6 py-4.5">
                <span className="t-small w-9 shrink-0 font-medium text-ember">{k.day}</span>
                <span className="t-label">{k.text}</span>
              </li>
            ))}
          </ol>
        </div>
        <div data-parallax-img="0.92" className="relative min-h-[380px] md:max-lg:min-h-[640px] overflow-hidden rounded-[24px] lg:rounded-[32px]">
          <Photo name="toys" alt="Wooden toy train on a wooden track in front of a toy village" sizes="(min-width: 1024px) 560px, 100vw" />
        </div>
      </div>
    </section>

    <section id="ski-room" aria-labelledby="ski-room-title" className="wrap section-y grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-20">
      <h2 id="ski-room-title" data-split className="t-h2">
        Warm boots by 07:30.
      </h2>
      <div className="flex flex-col gap-6">
        <p className="t-item max-w-[620px] leading-[1.35]">Every room has its own heated place in the ski room, with a hook for each helmet. Rental skis are fitted there the evening before, so the first thing you carry in the morning is coffee.</p>
        <p className="max-w-[560px] text-stone">Edges and wax are done overnight if you leave the skis on the left rack. If something pinches, we swap it on the spot. The door opens to the cleared path, and the gondola is 180 metres along it.</p>
        <TextLink to="/sella-ronda" className="self-start">
          Where to go from there
        </TextLink>
      </div>
    </section>
  </>
);
