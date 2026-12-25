import { Link } from "react-router-dom";
import { Photo } from "../components/Photo";
import { Steam } from "../components/Steam";
import { Eyebrow } from "../components/ui";
import { features } from "../data/home";

export const Features = () => (
  <section data-section="05" aria-labelledby="details">
    <div className="wrap section-y grid items-center gap-12 lg:grid-cols-[520fr_720fr] lg:gap-14 desk:gap-20">
      <div data-reveal data-parallax-img="0.9" className="relative aspect-[4/4.4] overflow-hidden rounded-[24px] lg:aspect-[520/640]">
        <Photo name="sauna" alt="Wooden sauna with a wide window onto the valley at dusk" sizes="(min-width: 1024px) 960px, 160vw" />
        <Steam className="right-0 bottom-[14%] h-1/3 w-2/5" />
      </div>
      <div className="flex flex-col gap-8 lg:gap-12">
        <div className="flex flex-col gap-5">
          <Eyebrow>The details</Eyebrow>
          <h2 id="details" data-split className="t-h2">
            Built around your ski day.
          </h2>
        </div>
        <ul data-stagger="0.06" className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:gap-y-8">
          {features.map((f, i) => (
            <li key={f.title} className="group relative flex flex-col gap-2 pt-[21px]">
              <span data-line aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-line" />
              <span aria-hidden="true" className="t-small font-medium text-clay">
                0{i + 1}
              </span>
              <h3 className="t-label">
                <Link to={f.to} className="link-line before:absolute before:inset-0">
                  {f.title}
                </Link>
              </h3>
              <p className="text-stone">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);
