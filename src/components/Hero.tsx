import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import Pear from "./Pear";
import { funFacts, site } from "../data/content";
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

  const [fact, setFact] = useState<(PickSpot & { id: number; text: string }) | null>(null);
  const nextFact = useRef(0);
  const showFact = (at: PickSpot) => {
    const i = nextFact.current++;
    setFact({ ...at, id: i, text: funFacts[i % funFacts.length] });
  };

  useEffect(() => {
    if (!fact) return;
    const timer = setTimeout(() => setFact(null), 7000);
    return () => clearTimeout(timer);
  }, [fact]);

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
          {site.role}
        </motion.p>

        <motion.div
          className="hero-actions"
          variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
          initial="hidden"
          animate={state}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <a className="hero-cta" href="#projects">
            Projects
          </a>
          <a
            className="hero-cta hero-cta--secondary"
            href="/CherieHua_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume
          </a>
        </motion.div>
      </div>

      {/* floating pears, click one! the first is annotated to invite it */}
      <FloatingPear mx={mx} my={my} size={64} px={22} py={14} bobDur={4.2} spot={{ top: 22, left: 12 }} className="hero-pear--lg" hint onPick={showFact} />
      <FloatingPear mx={mx} my={my} size={44} px={-30} py={20} bobDur={5.1} spot={{ top: 30, left: 82 }} onPick={showFact} />
      <FloatingPear mx={mx} my={my} size={34} px={14} py={-18} bobDur={3.6} spot={{ top: 66, left: 74 }} onPick={showFact} />

      <AnimatePresence mode="wait">
        {fact && (
          <motion.p
            key={fact.id}
            className={`hero-fact hero-fact--${fact.side}`}
            style={{ top: fact.y, left: fact.x }}
            role="status"
            initial={{ opacity: 0, scale: 0.6, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
            transition={{ delay: 0.3, type: "spring", bounce: 0.45, duration: 0.7 }}
          >
            <span className="hero-fact-label">fun fact:</span> {fact.text}
          </motion.p>
        )}
      </AnimatePresence>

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

type Spot = { top: number; left: number };

/** where a picked pear was, in px relative to the hero, and which edge to hang the note from */
type PickSpot = { x: number; y: number; side: "left" | "right" };

/** how long the drop-and-bounce animation runs */
const FALL_MS = 1900;

type FloatingPearProps = {
  mx: MotionValue<number>;
  my: MotionValue<number>;
  size: number;
  /** parallax strength in px */
  px: number;
  py: number;
  bobDur: number;
  /** starting position, as percentages of the hero */
  spot: Spot;
  className?: string;
  /** show the "click me!" sketch annotation */
  hint?: boolean;
  onPick: (at: PickSpot) => void;
};

/** picks a fresh spot, keeping clear of the centered text column */
function randomSpot(): Spot {
  const top = 16 + Math.random() * 58; // 16% – 74%
  const onLeft = Math.random() < 0.5;
  const left = onLeft
    ? 6 + Math.random() * 14 // 6% – 20%
    : 74 + Math.random() * 16; // 74% – 90%
  return { top, left };
}

function FloatingPear({ mx, my, size, px, py, bobDur, spot, className, hint, onPick }: FloatingPearProps) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<"floating" | "falling">("floating");
  const [dropY, setDropY] = useState(0);
  const [pos, setPos] = useState<Spot>(spot);
  const [picked, setPicked] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const x = useTransform(mx, (v) => v * px);
  const y = useTransform(my, (v) => v * py);

  const drop = () => {
    if (phase !== "floating" || reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const hero = ref.current.closest("section")!.getBoundingClientRect();
    setDropY(Math.max(hero.bottom - rect.bottom - 8, 60));
    setPicked(true);
    setPhase("falling");

    const y = rect.top + rect.height / 2 - hero.top;
    const onLeft = rect.left + rect.width / 2 < hero.left + hero.width / 2;
    onPick(
      onLeft
        ? { x: rect.left - hero.left, y, side: "left" }
        : { x: rect.right - hero.left, y, side: "right" },
    );
  };

  // once it has fallen and faded, bring it back somewhere new
  useEffect(() => {
    if (phase !== "falling") return;
    const timer = setTimeout(() => {
      setPos(randomSpot());
      setPhase("floating");
    }, FALL_MS + 600);
    return () => clearTimeout(timer);
  }, [phase]);

  return (
    <motion.div
      ref={ref}
      className={`hero-pear ${className ?? ""}`}
      style={{ top: `${pos.top}%`, left: `${pos.left}%`, x, y }}
    >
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
          {hint && !picked && <ClickMeSketch size={size} />}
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
            duration: FALL_MS / 1000,
            times: [0, 0.34, 0.5, 0.64, 0.75, 0.84, 1],
            // one easing per gap between the 7 keyframes
            ease: ["easeIn", "easeOut", "easeIn", "easeOut", "easeIn", "linear"],
          }}
        >
          <Pear size={size} />
        </motion.div>
      )}
    </motion.div>
  );
}

/**
 * A hand-drawn circle and "click me!" note, in the style of a
 * pencil annotation in a sketchbook.
 */
function ClickMeSketch({ size }: { size: number }) {
  // keep the 130x158 viewBox ratio so the circle stays round, sized
  // generously around the pear with room underneath for the note
  const w = size * 2.1;
  const h = w * (158 / 130);

  return (
    <motion.svg
      className="pear-hint"
      viewBox="0 0 130 158"
      width={w}
      height={h}
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.8, duration: 0.9 }}
    >
      {/* the loose, slightly wobbly circle */}
      <motion.path
        d="M65 16 C 92 15, 113 42, 112 71 C 111 101, 88 124, 62 123
           C 36 122, 16 98, 17 69 C 18 41, 39 17, 65 16
           C 78 16, 90 21, 98 30"
        fill="none"
        stroke="var(--hint-ink)"
        strokeWidth="2.6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 1.9, duration: 1.1, ease: "easeInOut" }}
      />
      <text
        className="pear-hint-text"
        x="70"
        y="146"
        textAnchor="middle"
        fill="var(--hint-ink)"
      >
        click me!
      </text>
    </motion.svg>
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
