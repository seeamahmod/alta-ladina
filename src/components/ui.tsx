import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeftIcon, ArrowRightIcon, InfoIcon } from "./icons";

type ButtonProps = {
  children: ReactNode;
  tone?: "dark" | "light";
  to?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  /** Stretch to the parent, text left and arrow right, as on the price cards */
  wide?: boolean;
  className?: string;
};

/** Pill button with the round arrow. The arrow slides through its circle on hover. */
export function Button({ children, tone = "dark", to, onClick, type = "button", disabled, wide = false, className = "" }: ButtonProps) {
  const dark = tone === "dark";
  const look = `group inline-flex min-h-13 items-center gap-4 rounded-full py-2 pr-2 pl-6 text-left leading-[1.2] font-semibold transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-45 ${dark ? "bg-ink text-white hover:bg-coal" : "bg-white text-ink hover:bg-sand"} ${wide ? "w-full justify-between" : ""} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <span aria-hidden="true" className={`relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-full ${dark ? "bg-white text-ink" : "bg-ink text-white"}`}>
        <ArrowRightIcon size={16} className="col-start-1 row-start-1 transition-transform duration-500 ease-out-soft group-hover:translate-x-8" />
        <ArrowRightIcon size={16} className="col-start-1 row-start-1 -translate-x-8 transition-transform duration-500 ease-out-soft group-hover:translate-x-0" />
      </span>
    </>
  );
  return to ? (
    <Link to={to} onClick={onClick} className={look}>
      {inner}
    </Link>
  ) : (
    <button type={type} onClick={onClick} disabled={disabled} className={look}>
      {inner}
    </button>
  );
}

export const TextLink = ({ to, children, className = "" }: { to: string; children: ReactNode; className?: string }) => (
  <Link to={to} className={`group inline-flex min-h-11 items-center gap-2 leading-[1.2] font-medium ${className}`}>
    <span className="link-line pb-0.5">{children}</span>
    <ArrowRightIcon className="shrink-0 transition-transform duration-500 ease-out-soft group-hover:translate-x-1" />
  </Link>
);

export const BackLink = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link to={to} className="group inline-flex min-h-11 items-center gap-2 self-start leading-[1.2] font-medium text-stone transition-colors duration-300 hover:text-ink">
    <ArrowLeftIcon className="shrink-0 transition-transform duration-500 ease-out-soft group-hover:-translate-x-1" />
    {children}
  </Link>
);

export const Eyebrow = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p className={`t-small flex items-center gap-2 font-medium ${className}`}>
    <span aria-hidden="true" className="size-1.5 rounded-full bg-clay" />
    {children}
  </p>
);

const chipTones = { white: "bg-white text-ink", sand: "bg-sand text-ink", clay: "bg-clay text-white", veil: "bg-white/12 text-white" };
export const Chip = ({ children, tone = "white", className = "" }: { children: ReactNode; tone?: keyof typeof chipTones; className?: string }) => (
  <span className={`t-small inline-flex rounded-full px-3 py-1.5 font-medium whitespace-nowrap ${chipTones[tone]} ${className}`}>{children}</span>
);

type HeadProps = { eyebrow: string; title: string; aside?: ReactNode; as?: "h1" | "h2"; id?: string; className?: string };

/** Eyebrow and heading on the left, a short text or button on the right */
export const SectionHead = ({ eyebrow, title, aside, as: Tag = "h2", id, className = "" }: HeadProps) => (
  <div className={`flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-10 ${className}`}>
    <div className="flex max-w-[640px] flex-col gap-5 desk:w-[640px]">
      <Eyebrow>{eyebrow}</Eyebrow>
      <Tag id={id} data-split className={`t-h2 ${Tag === "h2" ? "lg:text-wrap" : ""}`}>
        {title}
      </Tag>
    </div>
    {aside}
  </div>
);

export const Aside = ({ children, className = "" }: { children: ReactNode; className?: string }) => <p className={`max-w-[340px] text-stone lg:w-[340px] ${className}`}>{children}</p>;

/** Small remark that a page shows sample content */
export const Note = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p className={`t-small flex max-w-[620px] items-start gap-2.5 text-stone ${className}`}>
    <InfoIcon size={16} className="mt-0.5 shrink-0 text-clay" />
    <span>{children}</span>
  </p>
);

type TabsProps<T extends string> = { label: string; options: { value: T; label: string }[]; value: T; onChange: (v: T) => void; tone?: "white" | "sand" };

/** Row of pills that filters the list below it */
export const FilterTabs = <T extends string>({ label, options, value, onChange, tone = "white" }: TabsProps<T>) => (
  <div role="group" aria-label={label} className="-mx-5 rail scroll-px-5 gap-2 px-5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
    {options.map((o) => (
      <button
        key={o.value}
        type="button"
        aria-pressed={o.value === value}
        onClick={() => onChange(o.value)}
        className={`t-small min-h-11 rounded-full px-[18px] font-medium transition-colors duration-300 lg:min-h-10 ${o.value === value ? "bg-ink text-white" : tone === "sand" ? "bg-sand hover:bg-line" : "bg-white hover:bg-sand"}`}
      >
        {o.label}
      </button>
    ))}
  </div>
);

/** Two-way switch with a sliding white pill */
export const Switch = <T extends string | number>({ label, options, value, onChange }: { label: string; options: { value: T; label: string }[]; value: T; onChange: (v: T) => void }) => {
  const index = options.findIndex((o) => o.value === value);
  return (
    <div role="group" aria-label={label} className="relative inline-grid grid-flow-col auto-cols-fr rounded-full bg-sand p-1">
      <span aria-hidden="true" style={{ width: `calc((100% - 8px) / ${options.length})`, transform: `translateX(${index * 100}%)` }} className="absolute inset-y-1 left-1 rounded-full bg-white transition-transform duration-500 ease-out-soft" />
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)} className="t-small relative min-h-10 rounded-full px-5 font-medium whitespace-nowrap">
          {o.label}
        </button>
      ))}
    </div>
  );
};
