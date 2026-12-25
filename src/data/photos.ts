import sizes from "./photo-sizes.json";

export type PhotoName = keyof typeof sizes;

const files = import.meta.glob<string>("../assets/img/*.webp", { eager: true, query: "?url", import: "default" });
const url = (file: string) => files[`../assets/img/${file}.webp`];

export const photo = (name: PhotoName) => {
  const [width, height] = sizes[name];
  return { full: url(name), small: url(`${name}-800`), width, height };
};
