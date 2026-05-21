import { useRef, useState, type ReactNode, type MouseEvent } from "react";

export function MagneticButton({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [t, setT] = useState({ x: 0, y: 0 });

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    setT({ x: x * 0.25, y: y * 0.35 });
  };
  const reset = () => setT({ x: 0, y: 0 });

  return (
    <button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onClick={onClick}
      style={{ transform: `translate3d(${t.x}px, ${t.y}px, 0)` }}
      className="group relative flex items-center py-2 pr-3 pl-2 bg-bone text-onyx rounded-full transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] will-change-transform"
    >
      <span className="size-9 rounded-full bg-onyx flex items-center justify-center mr-4 transition-colors duration-500 group-hover:bg-crimson">
        <svg className="size-3.5 text-bone" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M13 5l7 7-7 7" />
        </svg>
      </span>
      <span className="text-xs font-medium tracking-[0.25em] uppercase pr-5">{children}</span>
    </button>
  );
}
