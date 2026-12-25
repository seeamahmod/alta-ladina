import { useState, type FormEvent } from "react";
import { contactErrors } from "../../lib/validate";
import { focusFirstError, TextArea, TextField } from "../Field";
import { Button } from "../ui";

export function DetailsStep({ onDone, onBack }: { onDone: (name: string) => void; onBack: () => void }) {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [tried, setTried] = useState(false);
  const errors = tried ? contactErrors(values) : {};
  const set = (key: keyof typeof values) => (value: string) => setValues({ ...values, [key]: value });

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTried(true);
    if (Object.keys(contactErrors(values)).length) return focusFirstError(e);
    onDone(values.name.trim().split(" ")[0]);
  };

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-6">
      <TextField label="Your name" autoComplete="name" value={values.name} onChange={set("name")} error={errors.name} />
      <TextField label="Email" type="email" autoComplete="email" value={values.email} onChange={set("email")} error={errors.email} hint="Used on this page only. Nothing is sent." />
      <TextArea label="Anything we should know? (optional)" placeholder="Allergies, ages of the children, late arrival" value={values.message} onChange={set("message")} />
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
        <Button type="submit">Finish demo booking</Button>
        <button type="button" onClick={onBack} className="min-h-11 font-medium underline decoration-clay underline-offset-4">
          Back
        </button>
      </div>
    </form>
  );
}
