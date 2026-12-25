import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { mainNav, moreNav } from "../data/nav";
import { useLenis } from "../lib/motion";
import { CloseIcon, MenuIcon } from "./icons";
import { Button } from "./ui";

const Logo = ({ onClick }: { onClick?: () => void }) => (
  <Link to="/" onClick={onClick} className="justify-self-start py-2 font-display text-2xl leading-[1.12] font-medium tracking-[-0.03em]">
    Alta Ladina
  </Link>
);

/** Leaves while reading down the page and returns as soon as the visitor scrolls up. */
function useHeaderState() {
  const [state, setState] = useState({ hidden: false, raised: false });
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setState({ hidden: y > last && y > 160, raised: y > 60 });
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return state;
}

export function Header() {
  const { hidden, raised } = useHeaderState();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const close = useCallback(() => setOpen(false), []);
  useEffect(close, [pathname, close]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-40 bg-snow transition-transform duration-500 ease-out-soft ${hidden ? "-translate-y-full focus-within:translate-y-0" : ""}`}>
        <div className={`wrap grid grid-cols-[1fr_auto] items-center transition-[padding] duration-500 ease-out-soft lg:grid-cols-[1fr_auto_1fr] ${raised ? "py-2.5 lg:py-3" : "py-2.5 lg:py-6"}`}>
          <Logo />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-7 desk:gap-9">
              {mainNav.map((l) => (
                <li key={l.to} className="flex">
                  <NavLink to={l.to} className="link-line py-2 leading-[1.2] font-medium">
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <Button to="/book" className="hidden! justify-self-end lg:inline-flex!">
            Book a stay
          </Button>
          <button type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} className="grid size-12 place-items-center rounded-full bg-ink text-white lg:hidden">
            <MenuIcon />
          </button>
        </div>
      </header>
      {open && <MobileMenu onClose={close} />}
    </>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    lenis?.stop();
    const items = () => Array.from(panel.current!.querySelectorAll<HTMLElement>("a,button"));
    panel.current!.querySelector("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab") return;
      const all = items();
      const edge = e.shiftKey ? all[0] : all[all.length - 1];
      if (document.activeElement !== edge) return;
      e.preventDefault();
      (e.shiftKey ? all[all.length - 1] : all[0]).focus();
    };
    // The panel only exists below the desktop layout.
    const wide = window.matchMedia("(width >= 1024px)");
    wide.addEventListener("change", onClose);
    document.addEventListener("keydown", onKey);
    return () => {
      wide.removeEventListener("change", onClose);
      document.removeEventListener("keydown", onKey);
      root.style.overflow = "";
      lenis?.start();
      opener?.focus?.();
    };
  }, [lenis, onClose]);

  return (
    <div ref={panel} data-lenis-prevent role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-50 flex animate-[menu-in_.45s_var(--ease-out-soft)] flex-col overflow-y-auto bg-snow lg:hidden">
      <div className="wrap flex items-center justify-between py-2.5">
        <Logo onClick={onClose} />
        <button type="button" aria-label="Close menu" onClick={onClose} className="grid size-12 place-items-center rounded-full bg-sand">
          <CloseIcon />
        </button>
      </div>
      <nav aria-label="Mobile" className="wrap flex grow flex-col justify-between gap-8 pt-6 pb-8">
        <ul className="flex flex-col">
          {mainNav.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} onClick={onClose} className="group flex items-center gap-3 py-2 font-display text-[2.25rem] leading-tight font-medium tracking-[-0.04em]">
                {l.label}
                <span aria-hidden="true" className="size-2 rounded-full bg-clay opacity-0 group-aria-[current=page]:opacity-100" />
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-8 rounded-[24px] bg-white p-5">
          <ul className="grid grid-cols-2 gap-x-4">
            {moreNav.map((l) => (
              <li key={l.to}>
                <Link to={l.to} onClick={onClose} className="flex min-h-11 items-center">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button to="/book" onClick={onClose} wide>
            Book a stay
          </Button>
        </div>
      </nav>
    </div>
  );
}
