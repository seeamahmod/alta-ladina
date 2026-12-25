import { Fragment } from "react";
import { Link } from "react-router-dom";
import { email, footerColumns, moreNav, phone } from "../data/nav";
import { useLenis } from "../lib/motion";
import { ArrowUpIcon } from "./icons";
import { Eyebrow } from "./ui";
import { Wordmark } from "./Wordmark";

const quiet = "transition-colors duration-300 hover:text-white";

export function Footer() {
  const lenis = useLenis();
  const toTop = () => {
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo(0, 0);
    document.getElementById("main")?.focus({ preventScroll: true });
  };
  return (
    <footer data-section="12" className="bg-ink text-white">
      <div className="wrap flex flex-col gap-14 pt-18 pb-10 lg:gap-20 lg:pt-30">
        <div className="flex flex-col justify-between gap-12 lg:min-h-41 lg:flex-row lg:gap-16">
          <div className="flex flex-col items-start gap-2">
            <Eyebrow>Say ciao</Eyebrow>
            {[email, phone].map((text) => (
              <Link key={text} to="/contact" className="link-line font-display text-[clamp(1.875rem,3.1vw,2.75rem)] leading-[1.12] font-medium tracking-[-0.03em]">
                {text}
              </Link>
            ))}
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:flex sm:justify-between lg:gap-12 desk:gap-18">
            {footerColumns.map((c) => (
              <div key={c.title} className="flex flex-col gap-3">
                <h2 className="t-small font-sans font-medium text-clay">{c.title}</h2>
                <ul className="flex flex-col gap-3">
                  {c.links.map((l) => (
                    <li key={l.label} className="flex">
                      <Link to={l.to} className={`relative text-white/80 before:absolute before:-inset-1.5 ${quiet}`}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <Wordmark />

        <div className="t-small flex flex-col gap-5 text-white/60">
          <div className="flex flex-col justify-between gap-4 border-t border-white/12 pt-6 md:flex-row">
            <p>© 2026 Alta Ladina · Famiglia Demetz since 1931</p>
            <p>
              <Link to="/privacy" className={`relative before:absolute before:-inset-2 ${quiet}`}>
                Privacy
              </Link>
              <span> · </span>
              <Link to="/imprint" className={`relative before:absolute before:-inset-2 ${quiet}`}>
                Imprint
              </Link>
            </p>
            <button type="button" onClick={toTop} className="group relative flex min-h-6 items-center gap-1 self-start md:-my-0.5 font-medium text-white before:absolute before:-inset-3">
              Back to top
              <ArrowUpIcon size={14} className="transition-transform duration-500 ease-out-soft group-hover:-translate-y-1" />
            </button>
          </div>
          <div className="flex flex-col justify-between gap-4 lg:flex-row">
            <p className="max-w-[640px] text-balance">Concept website. Designed and developed by ZynexLab. The lodge, its people, prices and reviews are invented.</p>
            <p className="flex flex-wrap gap-y-2">
              {moreNav.map((l, i) => (
                <Fragment key={l.to}>
                  {i > 0 && <span className="px-[0.4em]">·</span>}
                  <Link to={l.to} className={`relative before:absolute before:-inset-x-1 before:-inset-y-2 ${quiet}`}>
                    {l.label}
                  </Link>
                </Fragment>
              ))}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
