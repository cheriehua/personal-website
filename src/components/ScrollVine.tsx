import { motion, useScroll, useSpring } from "motion/react";
import "./ScrollVine.css";

/**
 * A vine that grows down the left edge as you scroll —
 * a progress bar in disguise.
 */
export default function ScrollVine() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <div className="scroll-vine" aria-hidden="true">
      <svg viewBox="0 0 30 800" preserveAspectRatio="none">
        <motion.path
          d="M15 0 C 8 60, 22 120, 15 180 C 8 240, 22 300, 15 360
             C 8 420, 22 480, 15 540 C 8 600, 22 660, 15 720 C 12 760, 18 780, 15 800"
          fill="none"
          stroke="var(--green-mid)"
          strokeWidth="3.5"
          strokeLinecap="round"
          style={{ pathLength: progress }}
        />
      </svg>
    </div>
  );
}
