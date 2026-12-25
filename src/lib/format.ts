const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const euro = (n: number) => `€${String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, ",")}`;

/** Dates are plain yyyy-mm-dd strings read in UTC, so server and browser always agree. */
export const parseDay = (iso: string) => new Date(`${iso}T00:00:00Z`);
export const addDays = (iso: string, n: number) => new Date(parseDay(iso).getTime() + n * 86400000).toISOString().slice(0, 10);
export const dayLabel = (iso: string) => {
  const d = parseDay(iso);
  return `${days[d.getUTCDay()]} ${d.getUTCDate()} ${months[d.getUTCMonth()]}`;
};
export const stayLabel = (iso: string, nights: number) => `${dayLabel(iso)} to ${dayLabel(addDays(iso, nights))}`;
export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const numbers = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"];
export const numberWord = (n: number) => numbers[n] ?? String(n);
