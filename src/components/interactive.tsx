import { useRef, type ReactNode, type PointerEvent } from "react";

export function Magnetic({ children, className = "" }: { children: ReactNode; className?: string }) {
  const r = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent) => {
    const el = r.current; if (!el) return;
    const b = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * 0.3}px,${(e.clientY - b.top - b.height / 2) * 0.3}px)`;
  };
  return (
    <div ref={r} onPointerMove={move} onPointerLeave={() => r.current && (r.current.style.transform = "")}
      className={`inline-block transition-transform duration-300 ease-out ${className}`}>{children}</div>
  );
}

export function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const r = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent) => {
    const el = r.current; if (!el) return;
    const b = el.getBoundingClientRect();
    const px = (e.clientX - b.left) / b.width, py = (e.clientY - b.top) / b.height;
    el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 8}deg) rotateY(${(px - 0.5) * 10}deg)`;
    el.style.setProperty("--cx", `${px * 100}%`); el.style.setProperty("--cy", `${py * 100}%`);
  };
  return (
    <div ref={r} data-hover onPointerMove={move} onPointerLeave={() => r.current && (r.current.style.transform = "")}
      className={`group relative overflow-hidden rounded-2xl border bg-card transition-transform duration-200 ease-out ${className}`}>
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
        style={{ background: "radial-gradient(400px circle at var(--cx) var(--cy), color-mix(in oklab, var(--primary) 18%, transparent), transparent 60%)" }} />
      <div className="relative">{children}</div>
    </div>
  );
}
