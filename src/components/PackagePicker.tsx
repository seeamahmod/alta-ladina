import { useState } from "react";
import { packages, type Nights } from "../data/packages";
import { PriceCard } from "./PriceCard";
import { Eyebrow, Switch } from "./ui";

export const nightOptions: { value: Nights; label: string }[] = [
  { value: 7, label: "7 nights" },
  { value: 3, label: "3 nights" },
];

/** Heading, nights switch and the three price cards, used on the home page and the packages page */
export function PackagePicker({ as: Tag = "h2" }: { as?: "h1" | "h2" }) {
  const [nights, setNights] = useState<Nights>(7);
  return (
    <div className="flex flex-col items-center gap-10 lg:gap-14">
      <div className="flex flex-col items-center gap-5 text-center">
        <Eyebrow>Packages</Eyebrow>
        <Tag data-split className="t-h2 text-balance">
          Ski packages, pass included.
        </Tag>
        <Switch label="Length of stay" options={nightOptions} value={nights} onChange={setNights} />
      </div>
      <ul data-stagger className="grid w-full items-start gap-4 lg:grid-cols-3 lg:gap-6">
        {packages.map((p) => (
          <li key={p.id}>
            <PriceCard pack={p} nights={nights} />
          </li>
        ))}
      </ul>
    </div>
  );
}
