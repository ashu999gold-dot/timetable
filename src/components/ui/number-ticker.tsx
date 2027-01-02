import { useEffect, useState } from "react";
import { useReducedMotion, useSpring } from "motion/react";

interface NumberTickerProps {
  value: number;
  decimals?: number;
  className?: string;
}

export function NumberTicker({ value, decimals = 1, className }: NumberTickerProps) {
  const prefersReduced = useReducedMotion();
  const spring = useSpring(value, { stiffness: 160, damping: 24, mass: 0.6 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(value);
      return;
    }
    spring.set(value);
  }, [value, prefersReduced, spring]);

  useEffect(() => {
    if (prefersReduced) return;
    return spring.on("change", (latest) => {
      setDisplay(latest);
    });
  }, [prefersReduced, spring]);

  return (
    <span className={className}>
      {display.toFixed(decimals)}
    </span>
  );
}
