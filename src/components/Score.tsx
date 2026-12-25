import { StarIcon } from "./icons";

export const Score = () => (
  <span className="flex items-center gap-3">
    <span className="font-display text-5xl leading-[1.12] font-medium tracking-[-0.04em]">4.9</span>
    <span className="flex flex-col leading-[1.4]">
      <span className="flex h-[22px] items-center gap-[1.4px] text-clay">
        {[0, 1, 2, 3, 4].map((i) => (
          <StarIcon key={i} size={14} />
        ))}
      </span>
      <span className="link-line t-small text-stone">from 640 stays</span>
    </span>
  </span>
);
