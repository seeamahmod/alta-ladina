import { useId, useState, type FormEvent } from "react";
import { isEmail } from "../lib/validate";
import { Button } from "./ui";

export function Newsletter() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const ok = isEmail(email);
    setState(ok ? "done" : "error");
    if (!ok) document.getElementById(id)?.focus();
  };
  const note = {
    idle: "Four letters a winter. Demo form, nothing is sent.",
    error: "Enter an email address such as name@example.com.",
    done: "That works. This is a demo, so nothing was sent and you are on no list.",
  }[state];
  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-3">
      <label htmlFor={id} className="t-small font-medium">
        Your email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id={id}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setState("idle");
          }}
          aria-invalid={state === "error"}
          aria-describedby={`${id}-note`}
          className={`h-13 w-full min-w-0 grow rounded-full border bg-snow px-6 transition-colors duration-300 hover:border-stone ${state === "error" ? "border-ember" : "border-transparent"}`}
        />
        <Button type="submit" className="shrink-0 self-start">
          Sign up
        </Button>
      </div>
      <p id={`${id}-note`} role="status" className={`t-small ${state === "error" ? "text-ember" : state === "done" ? "font-medium text-ink" : "text-stone"}`}>
        {note}
      </p>
    </form>
  );
}
