import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import Pear from "./Pear";
import { site } from "../data/content";
import "./Hero.css";

type HeroProps = { started: boolean };

export default function Hero({ started }: HeroProps) {
  const reduced = useReducedMotion();
  // normalized mouse position (-1 … 1) for pear parallax
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 15 });
  const my = useSpring(rawY, { stiffness: 60, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const { innerWidth, innerHeight } = window;
    rawX.set((e.clientX / innerWidth) * 2 - 1);
    rawY.set((e.clientY / innerHeight) * 2 - 1);
  };

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
  };
  const letter = {
    hidden: { y: "0.7em", opacity: 0 },
    show: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, bounce: 0.4, duration: 0.7 },
    },
  };

  const state = started || reduced ? "show" : "hidden";

  return (
    <section className="hero" onMouseMove={handleMouseMove} id="top">
      <CornerVine started={started} />

      {/* only visible in the night garden */}
      <div className="fireflies" aria-hidden="true">
        {Array.from({ length: 6 }).map((_, i) => (
          <span key={i} className="firefly" style={{ ["--i" as string]: i }} />
        ))}
      </div>

      <div className="hero-inner">
        <motion.p
          className="hero-kicker"
          variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
          initial="hidden"
          animate={state}
          transition={{ duration: 0.6 }}
        >
          hello, I'm
        </motion.p>

        <motion.h1
          className="hero-name"
          variants={container}
          initial="hidden"
          animate={state}
          aria-label={site.name}
        >
          {site.name.split("").map((ch, i) => (
            <motion.span
              key={i}
              variants={letter}
              className="hero-letter"
              aria-hidden="true"
            >
              {ch === " " ? " " : ch}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          className="hero-role"
          variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
          initial="hidden"
          animate={state}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          {site.role} · {site.tagline}
        </motion.p>

        <motion.a
          className="hero-cta"
          href="#projects"
          variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
          initial="hidden"
          animate={state}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          see what I've grown <span aria-hidden="true">🍐</span>
        </motion.a>
      </div>

      {/* floating pears — click one! */}
      <FloatingPear mx={mx} my={my} size={64} px={22} py={14} bobDur={4.2} style={{ top: "22%", left: "12%" }} className="hero-pear--lg" />
      <FloatingPear mx={mx} my={my} size={44} px={-30} py={20} bobDur={5.1} style={{ top: "30%", right: "14%" }} />
      <FloatingPear mx={mx} my={my} size={34} px={14} py={-18} bobDur={3.6} style={{ bottom: "24%", right: "24%" }} />

      <motion.div
        className="hero-scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: started ? 1 : 0 }}
        transition={{ delay: 1.4 }}
        aria-hidden="true"
      >
        <span className="hero-scroll-arrow">↓</span> scroll down to look around
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

type FloatingPearProps = {
  mx: MotionValue<number>;
  my: MotionValue<number>;
  size: number;
  /** parallax strength in px */
  px: number;
  py: number;
  bobDur: number;
  style: React.CSSProperties;
  className?: string;
};

function FloatingPear({ mx, my, size, px, py, bobDur, style, className }: FloatingPearProps) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<"floating" | "falling">("floating");
  const [dropY, setDropY] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  const x = useTransform(mx, (v) => v * px);
  const y = useTransform(my, (v) => v * py);

  const drop = () => {
    if (phase !== "floating" || reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const hero = ref.current.closest("section");
    const floor = hero ? hero.getBoundingClientRect().bottom : window.innerHeight;
    setDropY(Math.max(floor - rect.bottom - 8, 60));
    setPhase("falling");
  };

  return (
    <motion.div ref={ref} className={`hero-pear ${className ?? ""}`} style={{ ...style, x, y }}>
      {phase === "floating" ? (
        <motion.button
          className="hero-pear-btn"
          onClick={drop}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", bounce: 0.55, duration: 0.7 }}
          aria-label="A floating pear, click to pick it"
          title="pick me!"
        >
          <motion.span
            style={{ display: "block" }}
            animate={reduced ? undefined : { y: [0, -12, 0], rotate: [-3, 3, -3] }}
            transition={{ repeat: Infinity, duration: bobDur, ease: "easeInOut" }}
          >
            <Pear size={size} />
          </motion.span>
        </motion.button>
      ) : (
        <motion.div
          initial={{ y: 0, rotate: 0, opacity: 1 }}
          animate={{
            y: [0, dropY, dropY - dropY * 0.16, dropY, dropY - 10, dropY, dropY],
            rotate: [0, 24, 38, 50, 56, 60, 60],
            opacity: [1, 1, 1, 1, 1, 1, 0],
          }}
          transition={{
            duration: 1.9,
            times: [0, 0.34, 0.5, 0.64, 0.75, 0.84, 1],
            ease: ["easeIn", "easeOut", "easeIn", "easeOut", "easeIn", "linear"],
          }}
          onAnimationComplete={() => setTimeout(() => setPhase("floating"), 700)}
        >
          <Pear size={size} />
        </motion.div>
      )}
    </motion.div>
  );
}

/* a vine that draws itself along the top-left corner */
function CornerVine({ started }: { started: boolean }) {
  const reduced = useReducedMotion();
  const show = started || reduced;
  return (
    <svg
      className="hero-vine"
      viewBox="0 0 420 300"
      fill="none"
      aria-hidden="true"
    >
      <motion.path
        d="M-10 40 C 80 70, 140 20, 200 55 C 260 90, 330 60, 415 110"
        stroke="var(--green-mid)"
        strokeWidth="4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: show ? 1 : 0 }}
        transition={{ duration: 1.6, delay: 0.2, ease: "easeInOut" }}
      />
      {[
        { d: "M85 57 C 78 42, 62 36, 50 40 C 52 54, 70 63, 85 57 Z", delay: 0.7 },
        { d: "M205 56 C 212 40, 228 34, 240 39 C 238 53, 220 62, 205 56 Z", delay: 1.1 },
        { d: "M330 73 C 323 58, 307 52, 295 56 C 297 70, 315 79, 330 73 Z", delay: 1.5 },
      ].map((leaf, i) => (
        <motion.path
          key={i}
          d={leaf.d}
          fill="var(--green-soft)"
          initial={{ scale: 0, opacity: 0 }}
          animate={show ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: leaf.delay, type: "spring", bounce: 0.5, duration: 0.6 }}
          style={{ originX: 0.5, originY: 0.5 }}
        />
      ))}
    </svg>
  );
}
