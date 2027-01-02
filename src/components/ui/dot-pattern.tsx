import { useId } from "react";
import { cn } from "@/lib/utils";

interface DotPatternProps {
  className?: string;
  size?: number;
  radius?: number;
}

export function DotPattern({ className, size = 24, radius = 1 }: DotPatternProps) {
  const patternId = useId();
  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 h-full w-full fill-[var(--dot-color)] [mask-image:radial-gradient(ellipse_85%_60%_at_50%_0%,#000_55%,transparent_100%)]",
        className
      )}
    >
      <defs>
        <pattern
          id={patternId}
          width={size}
          height={size}
          patternUnits="userSpaceOnUse"
          patternContentUnits="userSpaceOnUse"
        >
          <circle cx={size / 2} cy={size / 2} r={radius} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
