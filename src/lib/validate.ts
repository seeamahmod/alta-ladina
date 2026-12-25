export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

export type ContactValues = { name: string; email: string; message?: string };

export function contactErrors(v: ContactValues, needsMessage = false) {
  const e: Partial<Record<keyof ContactValues, string>> = {};
  if (v.name.trim().length < 2) e.name = "Please tell us your name.";
  if (!isEmail(v.email)) e.email = "Enter an email address such as name@example.com.";
  if (needsMessage && (v.message ?? "").trim().length < 10) e.message = "A few more words, please. Ten characters or more.";
  return e;
}
