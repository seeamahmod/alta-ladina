import { useEffect, useState, type FormEvent } from "react";
import { useLocation } from "react-router-dom";
import { contactErrors } from "../lib/validate";
import { Choices, DemoResult, focusFirstError, TextArea, TextField } from "./Field";
import { Button } from "./ui";

const topics = [
  { value: "stay", label: "A stay" },
  { value: "guide", label: "A guide" },
  { value: "group", label: "Two rooms or more" },
  { value: "travel", label: "Getting here" },
];
const empty = { name: "", email: "", message: "" };

export function ContactForm() {
  const { search } = useLocation();
  const [topic, setTopic] = useState("stay");
  const [values, setValues] = useState(empty);
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);
  const errors = tried ? contactErrors(values, true) : {};
  const set = (key: keyof typeof empty) => (value: string) => setValues({ ...values, [key]: value });

  // Read after mount: the ready-made HTML does not know the link.
  useEffect(() => {
    const wanted = new URLSearchParams(search).get("topic");
    if (topics.some((t) => t.value === wanted)) setTopic(wanted!);
  }, [search]);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTried(true);
    if (Object.keys(contactErrors(values, true)).length) return focusFirstError(e);
    setSent(true);
  };

  if (sent)
    return (
      <DemoResult
        title={`De gra, ${values.name.trim().split(" ")[0]}. That reads well.`}
        onReset={() => {
          setValues(empty);
          setTried(false);
          setSent(false);
        }}
        resetLabel="Write another message"
      >
        <p>With a real lodge behind this page, your message about “{topics.find((t) => t.value === topic)!.label.toLowerCase()}” would be on its way to the family.</p>
      </DemoResult>
    );

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-6">
      <Choices label="What is it about?" name="topic" value={topic} onChange={setTopic} options={topics} />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Your name" autoComplete="name" value={values.name} onChange={set("name")} error={errors.name} />
        <TextField label="Email" type="email" autoComplete="email" value={values.email} onChange={set("email")} error={errors.email} />
      </div>
      <TextArea label="Your message" placeholder="Dates, ages of the children, favourite cake" value={values.message} onChange={set("message")} error={errors.message} />
      <Button type="submit" className="self-start">
        Send to the family
      </Button>
      <p className="t-small text-stone">Demo form: it checks what you type and sends nothing.</p>
    </form>
  );
}
