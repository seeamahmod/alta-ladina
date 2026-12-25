import { Link, useParams } from "react-router-dom";
import { Photo } from "../components/Photo";
import { Prose } from "../components/Prose";
import { BackLink, Button, Chip, Note } from "../components/ui";
import { articleBySlug, articles } from "../data/journal";
import { NotFound } from "./NotFound";

export function ArticlePage() {
  const article = articleBySlug(useParams().slug);
  if (!article) return <NotFound />;
  const at = articles.indexOf(article);
  const more = [articles[(at + 1) % articles.length], articles[(at + 2) % articles.length]];
  return (
    <>
      <article>
        <div className="wrap grid items-center gap-10 pt-24 md:grid-cols-2 lg:gap-20 lg:pt-33">
          <header className="flex flex-col gap-6 md:self-stretch">
            <BackLink to="/journal">Journal</BackLink>
            <h1 data-split className="t-cta md:mt-auto">
              {article.title}
            </h1>
            <p className="t-small text-stone md:mb-auto">
              {article.author} · <time dateTime={article.iso}>{article.date}</time> · {article.minutes} min
            </p>
          </header>
          <div className={`relative overflow-hidden rounded-[24px] lg:rounded-[32px] ${article.frame}`}>
            <Photo priority name={article.photo} alt={article.alt} sizes="(min-width: 1366px) 620px, (min-width: 768px) 50vw, 100vw" className={article.focus} />
          </div>
        </div>
        <div className="mx-auto flex w-full max-w-[720px] flex-col gap-10 px-5 py-14 lg:py-24">
          <p className="t-item leading-[1.35]">{article.intro}</p>
          <Prose blocks={article.body} />
          <div className="flex flex-col items-start gap-6 border-t border-line pt-8">
            <Button to={article.link.to}>{article.link.label}</Button>
            <Note>The author is part of this concept. Facts about the region were checked in December 2026.</Note>
          </div>
        </div>
      </article>
      <section aria-labelledby="more" className="bg-white">
        <div className="wrap section-y flex flex-col gap-8 lg:gap-12">
          <h2 id="more" className="t-h2">
            Read on.
          </h2>
          <ul className="grid gap-4 md:grid-cols-2 lg:gap-6">
            {more.map((a) => (
              <li key={a.slug} className="group relative grid grid-cols-[112px_1fr] items-center gap-5 rounded-[28px] bg-snow p-3 pr-5 sm:grid-cols-[180px_1fr]">
                <span className={`relative overflow-hidden rounded-[20px] ${a.frame}`}>
                  <Photo name={a.photo} alt="" sizes="180px" className={a.focus} />
                </span>
                <div className="flex flex-col items-start gap-3">
                  <Chip tone="sand">{a.kicker}</Chip>
                  <h3 className="t-item">
                    <Link to={`/journal/${a.slug}`} className="before:absolute before:inset-0">
                      {a.title}
                    </Link>
                  </h3>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
