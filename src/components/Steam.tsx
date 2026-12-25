/** Soft steam above the sauna stove. Only light and opacity, drawn in CSS. */
export const Steam = ({ className = "" }: { className?: string }) => (
  <div aria-hidden="true" className={`steam pointer-events-none absolute ${className}`}>
    <span />
    <span />
    <span />
  </div>
);
