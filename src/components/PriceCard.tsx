import { Link } from "react-router-dom";
import type { Nights, Package } from "../data/packages";
import { euro } from "../lib/format";
import { CheckIcon } from "./icons";
import { Button, Chip } from "./ui";

export function PriceCard({ pack, nights }: { pack: Package; nights: Nights }) {
  const dark = Boolean(pack.popular);
  const quiet = dark ? "text-white/70" : "text-stone";
  return (
    <article className={`flex flex-col gap-7 rounded-[28px] p-6 sm:p-8 lg:max-desk:p-6 ${dark ? "bg-ink text-white" : "bg-snow"}`}>
      <div className="flex items-center justify-between gap-3">
        <h3 className="t-label">
          <Link to={`/packages/${pack.id}`} className="link-line">
            {pack.name}
          </Link>
        </h3>
        {dark && <Chip tone="clay">Most popular</Chip>}
      </div>
      <p key={nights} className="step-in flex items-end gap-3">
        <span className="font-display text-[3.5rem] lg:max-desk:text-[2.75rem] leading-[1.12] font-medium tracking-[-0.04em]">{euro(pack.price[nights])}</span>
        <span className={`pb-[3px] whitespace-nowrap ${quiet}`}>/ 2 adults</span>
      </p>
      <ul className={`flex flex-col gap-3 border-t pt-6 leading-[1.4] ${dark ? "border-white/12" : "border-line"}`}>
        {pack.includes[nights].map((text) => (
          <li key={text} className="flex gap-2.5">
            <CheckIcon size={20} className="shrink-0" />
            {text}
          </li>
        ))}
      </ul>
      <Button to={`/book?package=${pack.id}&nights=${nights}`} tone={dark ? "light" : "dark"} wide>
        Choose {pack.name}
      </Button>
    </article>
  );
}
