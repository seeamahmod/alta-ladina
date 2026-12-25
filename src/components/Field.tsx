import { useId, type FormEvent, type InputHTMLAttributes, type ReactNode } from "react";
import { CheckIcon, MinusIcon, PlusIcon } from "./icons";

const box = "w-full rounded-[16px] border bg-snow px-5 transition-colors duration-300 placeholder:text-stone hover:border-stone";
const edge = (error?: string) => (error ? "border-ember" : "border-transparent");

type A11y = { id: string; "aria-invalid": boolean; "aria-describedby": string };

/** Label, control, then hint or error, wired together for screen readers. */
function Field({ label, hint, error, children }: { label: string; hint?: string; error?: string; children: (a11y: A11y) => ReactNode }) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="t-small font-medium">
        {label}
      </label>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": `${id}-note` })}
      <p id={`${id}-note`} className={`t-small empty:hidden ${error ? "text-ember" : "text-stone"}`}>
        {error || hint}
      </p>
    </div>
  );
}

type Common = { label: string; hint?: string; error?: string; value: string; onChange: (value: string) => void };

export const TextField = ({ label, hint, error, value, onChange, ...rest }: Common & Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange">) => (
  <Field label={label} hint={hint} error={error}>
    {(a11y) => <input {...rest} {...a11y} value={value} onChange={(e) => onChange(e.target.value)} className={`h-13 ${box} ${edge(error)}`} />}
  </Field>
);

export const TextArea = ({ label, hint, error, value, onChange, placeholder }: Common & { placeholder?: string }) => (
  <Field label={label} hint={hint} error={error}>
    {(a11y) => <textarea {...a11y} rows={5} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} className={`py-4 ${box} ${edge(error)}`} />}
  </Field>
);

/** Radio buttons drawn as pills */
export const Choices = ({ label, name, value, onChange, options }: Omit<Common, "hint" | "error"> & { name: string; options: { value: string; label: string }[] }) => (
  <fieldset>
    <legend className="t-small mb-2 font-medium">{label}</legend>
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <label key={o.value} className="t-small relative flex min-h-11 cursor-pointer items-center rounded-full bg-snow px-[18px] font-medium transition-colors duration-300 hover:bg-sand has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-clay">
          <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="absolute inset-0 cursor-pointer opacity-0" />
          {o.label}
        </label>
      ))}
    </div>
  </fieldset>
);

export const Counter = ({ label, note, value, min, max, onChange }: { label: string; note?: string; value: number; min: number; max: number; onChange: (n: number) => void }) => (
  <div role="group" aria-label={label} className="flex items-center justify-between gap-4 rounded-[16px] bg-snow py-3 pr-3 pl-5">
    <p className="flex flex-col leading-tight font-medium">
      {label}
      {note && <span className="t-small font-normal text-stone">{note}</span>}
    </p>
    <div className="flex items-center gap-1">
      <button type="button" aria-label={`Fewer: ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)} className="grid size-11 place-items-center rounded-full bg-white transition-colors duration-300 hover:bg-sand disabled:cursor-not-allowed disabled:opacity-40">
        <MinusIcon />
      </button>
      <output aria-live="polite" className="w-8 text-center font-medium tabular-nums">
        {value}
      </output>
      <button type="button" aria-label={`More: ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)} className="grid size-11 place-items-center rounded-full bg-white transition-colors duration-300 hover:bg-sand disabled:cursor-not-allowed disabled:opacity-40">
        <PlusIcon />
      </button>
    </div>
  </div>
);

/** After a failed check, wait for the messages to render and go to the first field that needs attention. */
export const focusFirstError = (e: FormEvent<HTMLFormElement>) => {
  const form = e.currentTarget;
  requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
};

/** On-page answer after a form. Every form on this site is a demo, and this says so. */
export const DemoResult = ({ title, children, onReset, resetLabel }: { title: string; children: ReactNode; onReset: () => void; resetLabel: string }) => (
  <div role="status" className="step-in flex flex-col items-start gap-5">
    <span className="grid size-13 place-items-center rounded-full bg-moss text-white">
      <CheckIcon size={20} />
    </span>
    <p className="t-title">{title}</p>
    <div className="flex flex-col gap-3 text-stone">{children}</div>
    <p className="t-small rounded-full bg-sand px-4 py-2 font-medium">Demo form: nothing was sent and nothing was stored.</p>
    <button type="button" onClick={onReset} className="min-h-11 font-medium underline decoration-clay underline-offset-4">
      {resetLabel}
    </button>
  </div>
);
