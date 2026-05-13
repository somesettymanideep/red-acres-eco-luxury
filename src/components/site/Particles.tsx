import { useMemo } from "react";

export function Particles({ count = 16 }: { count?: number }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 6 + Math.random() * 14,
        delay: Math.random() * 12,
        duration: 14 + Math.random() * 18,
        hue: Math.random() > 0.5 ? "var(--leaf)" : "var(--gold)",
      })),
    [count]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {items.map((p) => (
        <span
          key={p.id}
          className="absolute block animate-drift rounded-full blur-[1px]"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            background: `radial-gradient(circle at 30% 30%, ${p.hue}, transparent 70%)`,
            animationDelay: `-${p.delay}s`,
            animationDuration: `${p.duration}s`,
            opacity: 0.55,
          }}
        />
      ))}
    </div>
  );
}
