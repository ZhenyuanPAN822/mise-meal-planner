import { useReveal } from "../lib.js";

export function Reveal({ children, delay = 0, className = "" }) {
  const [ref, shown] = useReveal();
  return (
    <div ref={ref} className={className} style={{ opacity: shown ? 1 : 0, transform: shown ? "none" : "translateY(20px)", transition: `opacity .8s cubic-bezier(.2,.7,.2,1) ${delay}s, transform .8s cubic-bezier(.2,.7,.2,1) ${delay}s` }}>
      {children}
    </div>
  );
}
export const Eyebrow = ({ children, light = false }) => (
  <div className={`text-[11px] font-bold uppercase tracking-[.24em] ${light ? "text-terra-100" : "text-terra"}`}>{children}</div>
);
