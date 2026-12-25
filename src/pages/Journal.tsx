import { Link } from "react-router-dom";
import { Photo } from "../components/Photo";
import { Aside, Chip, SectionHead } from "../components/ui";
import { articles } from "../data/journal";

export function Journal() {
  const [first, ...rest] = articles;
  return (
    <section className="wrap flex flex-col gap-10 pt-28 pb-18 lg:gap-14 lg:pt-41 lg:pb-30">
      <SectionHead as="h1" eyebrow="Journal" title="Notes from the ski room bench." aside={<Aside>Written by the family and the guides, usually while somebody else looks for a glove.</Aside>} />
      <article className="group relative grid overflow-hidden rounded-[28px] bg-white p-3 lg:grid-cols-[7fr_5fr]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] lg:aspect-auto lg:min-h-[500px]">
          <Photo priority name={first.photo} alt={first.alt} sizes="(min-width: 1366px) 760px, 100vw" className="transition-transform duration-1000 ease-out-soft group-hover:scale-104" />
          <Chip className="absolute top-3 left-3">{first.kicker}</Chip>
        </div>
        <div className="flex flex-col justify-between gap-8 px-3 pt-6 pb-4 lg:p-10">
          <p className="t-small text-stone">
            {first.date} · {first.minutes} min
          </p>
          <div className="flex flex-col gap-4">
            <h2 className="t-h2">
              <Link to={`/journal/${first.slug}`} className="before:absolute before:inset-0">
                {first.title}
              </Link>
            </h2>
            <p className="max-w-[420px] text-stone">{first.intro}</p>
          </div>
        </div>
      </article>
      <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:gap-y-16">
        {rest.map((a, i) => (
          <li key={a.slug} data-reveal className={i % 2 ? "lg:pt-20" : ""}>
            <article className="group relative flex flex-col gap-5">
              <div data-zoom="1.1" className={`relative overflow-hidden rounded-[24px] ${a.frame}`}>
                <Photo name={a.photo} alt={a.alt} sizes="(min-width: 1366px) 648px, (min-width: 640px) 50vw, 100vw" className={a.focus} />
                <Chip className="absolute top-4 left-4">{a.kicker}</Chip>
              </div>
              <p className="t-small text-stone">
                {a.date} · {a.minutes} min
              </p>
              <h2 className="font-display text-[1.75rem] leading-[1.15] font-medium tracking-[-0.03em] lg:text-[2.25rem]">
                <Link to={`/journal/${a.slug}`} className="before:absolute before:inset-0">
                  {a.title}
                </Link>
              </h2>
              <p className="max-w-[480px] text-stone">{a.intro}</p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
