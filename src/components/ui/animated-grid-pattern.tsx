import { useId, useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface AnimatedGridPatternProps {
  className?: string;
  width?: number;
  height?: number;
  numSquares?: number;
}

const MAX_COLS = 34;
const MAX_ROWS = 18;

/** Deterministic pseudo-random sequence so SSR/hydration and renders stay clean. */
function seededPositions(count: number) {
  const items: { id: number; col: number; row: number; duration: number; delay: number }[] = [];
  let seed = 1337;
  const next = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < count; i++) {
    items.push({
      id: i,
      col: Math.floor(next() * MAX_COLS),
      row: Math.floor(next() * MAX_ROWS),
      duration: 4.5 + next() * 4,
      delay: next() * 5,
    });
  }
  return items;
}

export function AnimatedGridPattern({
  className,
  width = 48,
  height = 48,
  numSquares = 22,
}: AnimatedGridPatternProps) {
  const patternId = useId();
  const prefersReduced = useReducedMotion();
  const squares = useMemo(() => seededPositions(numSquares), [numSquares]);

  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 h-full w-full [mask-image:radial-gradient(ellipse_90%_68%_at_50%_0%,#000_42%,transparent_100%)]",
        className
      )}
    >
      <defs>
        <pattern
          id={patternId}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={-1}
          y={-1}
        >
          <path
            d={`M.5 ${height}V.5H${width}`}
            fill="none"
            stroke="var(--grid-line-color)"
            strokeWidth={1}
          />
        </pattern>
      </defs>

      <rect width="100%" height="100%" fill={`url(#${patternId})`} />

      <svg x={-1} y={-1} className="overflow-visible">
        {squares.map((sq) =>
          prefersReduced ? (
            <rect
              key={sq.id}
              width={width - 1}
              height={height - 1}
              x={sq.col * width + 1}
              y={sq.row * height + 1}
              fill="var(--grid-square-color)"
              fillOpacity={0.35}
            />
          ) : (
            <motion.rect
              key={sq.id}
              width={width - 1}
              height={height - 1}
              x={sq.col * width + 1}
              y={sq.row * height + 1}
              fill="var(--grid-square-color)"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.75, 0] }}
              transition={{
                duration: sq.duration,
                repeat: Infinity,
                repeatType: "loop",
                delay: sq.delay,
                ease: "easeInOut",
              }}
            />
          )
        )}
      </svg>
    </svg>
  );
}
