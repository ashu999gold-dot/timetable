import { cn } from "@/lib/utils";

interface BorderBeamProps {
  className?: string;
  colorFrom?: string;
  durationSec?: number;
}

/**
 * Razor-sharp animated perimeter beam rendered as an SVG stroke so it can
 * never bleed into translucent card interiors across any browser engine.
 */
export function BorderBeam({
  className,
  colorFrom = "var(--accent)",
  durationSec = 9,
}: BorderBeamProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn(
        "no-print pointer-events-none absolute inset-0 h-full w-full overflow-visible rounded-[inherit]",
        className
      )}
    >
      <rect
        x="0.75"
        y="0.75"
        width="calc(100% - 1.5px)"
        height="calc(100% - 1.5px)"
        rx="15"
        ry="15"
        fill="none"
        stroke={colorFrom}
        strokeWidth="1.5"
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray="16 84"
        className="border-beam-stroke"
        style={{
          animationDuration: `${durationSec}s`,
        }}
      />
    </svg>
  );
}
