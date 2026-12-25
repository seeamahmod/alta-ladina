import { useId, useState } from "react";
import type { Faq } from "../data/faq";
import { MinusIcon, PlusIcon } from "./icons";

/** White cards, one open at a time. The first one starts open, as in the design. */
export function Accordion({ items, startOpen = 0 }: { items: Faq[]; startOpen?: number }) {
  const id = useId();
  const [open, setOpen] = useState(startOpen);
  return (
    <div data-stagger="0.07" className="flex flex-col gap-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="rounded-[20px] bg-white">
            <h3 className="t-label">
              <button type="button" aria-expanded={isOpen} aria-controls={`${id}-${i}`} onClick={() => setOpen(isOpen ? -1 : i)} className="group flex w-full items-center gap-4 rounded-[20px] py-5 pr-5 pl-5 text-left sm:pl-7">
                <span className="grow">{item.q}</span>
                <span className={`grid size-10 shrink-0 place-items-center rounded-full transition-colors duration-300 ${isOpen ? "bg-ink text-white" : "bg-sand group-hover:bg-line"}`}>{isOpen ? <MinusIcon size={20} /> : <PlusIcon size={20} />}</span>
              </button>
            </h3>
            <div id={`${id}-${i}`} data-open={isOpen} className={`fold ${isOpen ? "lg:-mt-2" : ""}`}>
              <div>
                <p className="max-w-[616px] px-5 pb-5 leading-[1.6] text-stone sm:px-7">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
