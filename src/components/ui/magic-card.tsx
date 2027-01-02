import * as React from "react";
import { cn } from "@/lib/utils";

interface MagicCardProps extends React.HTMLAttributes<HTMLDivElement> {
  gradientSize?: number;
}

/**
 * Restrained cursor-tracking spotlight card inspired by Magic UI.
 * Updates CSS variables directly on the DOM node to avoid React re-renders.
 */
export function MagicCard({
  children,
  className,
  gradientSize = 260,
  onPointerMove,
  onPointerLeave,
  ...props
}: MagicCardProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    }
    onPointerMove?.(e);
  };

  const handleLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el) {
      el.style.setProperty("--mx", "-999px");
      el.style.setProperty("--my", "-999px");
    }
    onPointerLeave?.(e);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={
        {
          "--mx": "-999px",
          "--my": "-999px",
          "--spotlight-size": `${gradientSize}px`,
        } as React.CSSProperties
      }
      className={cn(
        "magic-card group/magic relative overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition-colors duration-200 hover:border-line-strong",
        className
      )}
      {...props}
    >
      {/* Clipped spotlight wash & border layers so dropdowns can overflow when needed */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
      >
        <div
          className="absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/magic:opacity-100"
          style={{
            background:
              "radial-gradient(var(--spotlight-size) circle at var(--mx) var(--my), var(--spotlight-color), transparent 72%)",
          }}
        />
        <div
          className="absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/magic:opacity-100"
          style={{
            boxShadow: "inset 0 0 0 1px var(--spotlight-border)",
          }}
        />
      </div>
      <div className="relative z-10 rounded-[inherit]">{children}</div>
    </div>
  );
}
