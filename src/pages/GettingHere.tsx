import { useState } from "react";
import { CarIcon, PlaneIcon, TrainIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { Eyebrow, Note, TextLink } from "../components/ui";
import { airports, modes, type ModeId } from "../data/travel";

const icons = { plane: PlaneIcon, train: TrainIcon, car: CarIcon };
const farthest = Math.max(...airports.map((a) => a.km));

export function GettingHere() {
  const [mode, setMode] = useState<ModeId>("train");
  return (
    <>
      <section className="wrap grid gap-8 pt-28 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-20 lg:pt-41">
        <div className="flex flex-col gap-5">
          <Eyebrow>Getting here</Eyebrow>
          <h1 data-split className="t-hero">
            Come up slowly.
          </h1>
        </div>
        <p className="max-w-[420px] text-lg text-stone lg:pb-4">Selva is the last village before the passes, at 1,563 metres. However you come, the final twenty minutes are the best part.</p>
      </section>

      <section aria-label="Ways to travel" className="wrap section-y flex flex-col gap-6">
        <div role="tablist" aria-label="Ways to travel" className="grid grid-cols-3 gap-2 lg:gap-4">
          {modes.map((m) => {
            const Glyph = icons[m.id];
            const on = m.id === mode;
            return (
              <button
                key={m.id}
                id={`tab-${m.id}`}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls={`panel-${m.id}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setMode(m.id)}
                onKeyDown={(e) => {
                  const by = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
                  if (!by) return;
                  const next = modes[(modes.indexOf(m) + by + modes.length) % modes.length].id;
                  setMode(next);
                  document.getElementById(`tab-${next}`)?.focus();
                }}
                className={`flex min-h-20 flex-col items-start justify-between gap-3 rounded-[20px] p-4 text-left font-medium transition-colors duration-300 sm:flex-row sm:items-center sm:px-6 ${on ? "bg-ink text-white" : "bg-white hover:bg-sand"}`}
              >
                {m.label}
                <Glyph size={24} />
              </button>
            );
          })}
        </div>
        {modes.map((m) => (
          <div key={m.id} id={`panel-${m.id}`} role="tabpanel" aria-labelledby={`tab-${m.id}`} hidden={m.id !== mode} className="step-in rounded-[28px] bg-white p-6 sm:p-10 lg:p-16">
            <div className="grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-20">
              <div className="flex flex-col justify-between gap-8">
                <h2 className="t-h2">{m.title}</h2>
                <Note>{m.tip}</Note>
              </div>
              <ol className="flex flex-col">
                {m.steps.map((s, i) => (
                  <li key={s.title} className="relative flex gap-6 pb-9 last:pb-0">
                    {i < m.steps.length - 1 && <span aria-hidden="true" className="absolute top-10 bottom-0 left-[19px] w-px bg-line" />}
                    <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-sand font-medium">
                      {i + 1}
                    </span>
                    <div className="flex flex-col gap-1.5 pt-1.5">
                      <h3 className="t-label">{s.title}</h3>
                      <p className="max-w-[520px] text-stone">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ))}
      </section>

      <section aria-labelledby="airports" className="bg-white">
        <div className="wrap section-y grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-20">
          <div className="flex flex-col gap-5">
            <h2 id="airports" data-split className="t-h2">
              Airports, by distance.
            </h2>
            <p className="max-w-[340px] text-stone">Kilometres to Val Gardena as given by the valley's tourist office. Travel times are for a road without snow or queues.</p>
          </div>
          <ul className="flex flex-col">
            {airports.map((a) => (
              <li key={a.name} className="flex flex-col gap-2 border-t border-line py-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="t-item">{a.name}</h3>
                  <p className="font-medium tabular-nums">{a.km} km</p>
                </div>
                <span aria-hidden="true" className="h-1.5 rounded-full bg-sand">
                  <span data-line className="block h-full rounded-full bg-clay" style={{ width: `${(a.km / farthest) * 100}%` }} />
                </span>
                <p className="t-small text-stone">{a.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="village" aria-labelledby="village-title" className="wrap section-y grid items-center gap-10 md:grid-cols-2 lg:gap-20">
        <div data-parallax-img="0.92" className="relative aspect-[4/4.4] overflow-hidden rounded-[24px] lg:rounded-[32px]">
          <Photo name="winter-path" alt="Snowy footpath between a wooden fence and trees in low sun" sizes="(min-width: 768px) 50vw, 100vw" />
        </div>
        <div className="flex flex-col items-start gap-6">
          <Eyebrow>In the village</Eyebrow>
          <h2 id="village-title" data-split className="t-h2">
            From here on, you walk.
          </h2>
          <address className="text-lg text-stone not-italic">
            Strada Ciampinoi 12
            <br />
            39048 Selva, Val Gardena
          </address>
          <ul className="flex w-full flex-col">
            {["180 metres to the gondola, on a cleared path", "Shuttle to Plan de Gralba every 20 minutes", "Five minutes to the church, the bakery and the ice rink"].map((t) => (
              <li key={t} className="border-t border-line py-4">
                {t}
              </li>
            ))}
          </ul>
          <Note>The address belongs to the concept. Please do not look for us there.</Note>
          <TextLink to="/contact">Tell us when you arrive</TextLink>
        </div>
      </section>
    </>
  );
}
