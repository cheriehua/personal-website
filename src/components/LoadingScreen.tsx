import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { site } from "../data/content";
import "./LoadingScreen.css";

type Props = { onDone: () => void };

/**
 * Seed drops → stem draws itself → leaves unfurl → a pear grows
 * and ripens → the overlay lifts away. Click anywhere to skip.
 */
export default function LoadingScreen({ onDone }: Props) {
  const reduced = useReducedMotion();
  const done = useRef(false);

  const finish = () => {
    if (!done.current) {
      done.current = true;
      onDone();
    }
  };

  useEffect(() => {
    const t = setTimeout(finish, reduced ? 400 : 3100);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  return (
    <motion.div
      className="loader"
      onClick={finish}
      exit={{ y: "-100%", transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
      role="status"
      aria-label="Loading"
    >
      <div className="loader-scene">
        <svg viewBox="0 0 220 250" width="220" height="250" aria-hidden="true">
          {/* soil mound */}
          <motion.path
            d="M40 218 Q 110 200 180 218"
            fill="none"
            stroke="var(--soil)"
            strokeWidth="5"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.7 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />

          {/* seed drops in and settles into the soil */}
          <motion.ellipse
            cx="110"
            cy="206"
            rx="6"
            ry="8"
            fill="var(--soil)"
            initial={{ y: -170, opacity: 0, scaleY: 1 }}
            animate={{
              y: 0,
              opacity: 1,
              scaleY: [1, 1, 0.7, 1],
            }}
            transition={{
              duration: 0.55,
              delay: 0.15,
              ease: [0.3, 0, 0.6, 1],
              scaleY: { duration: 0.75, times: [0, 0.73, 0.85, 1] },
            }}
          />

          {/* stem draws upward */}
          <motion.path
            d="M110 206 C 104 170, 116 140, 110 96"
            fill="none"
            stroke="var(--green-accent)"
            strokeWidth="4.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, delay: 0.85, ease: "easeInOut" }}
          />

          {/* left leaf */}
          <motion.path
            d="M107 160 C 92 152, 78 154, 72 162 C 80 172, 97 172, 107 160 Z"
            fill="var(--green-mid)"
            initial={{ scale: 0, rotate: -30, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.45, type: "spring", bounce: 0.5 }}
            style={{ originX: 1, originY: 0.4 }}
          />

          {/* right leaf */}
          <motion.path
            d="M112 134 C 127 126, 141 128, 147 136 C 139 146, 122 146, 112 134 Z"
            fill="var(--green-mid)"
            initial={{ scale: 0, rotate: 30, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.6, type: "spring", bounce: 0.5 }}
            style={{ originX: 0, originY: 0.4 }}
          />

          {/* little branch for the pear */}
          <motion.path
            d="M110 100 C 118 96, 126 96, 132 100"
            fill="none"
            stroke="var(--green-accent)"
            strokeWidth="3.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.35, delay: 1.75, ease: "easeOut" }}
          />

          {/* the pear grows and ripens */}
          <motion.g
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 2.05, type: "spring", bounce: 0.45 }}
            style={{ originX: 0.48, originY: 0 }}
          >
            {/* body — unripe base */}
            <path
              d="M132 104
                 C 135 104, 136 109, 137 113
                 C 138 117, 142 119, 143 124
                 C 144 132, 139 138, 132 138
                 C 125 138, 120 132, 121 124
                 C 122 119, 126 117, 127 113
                 C 128 109, 129 104, 132 104 Z"
              fill="var(--green-soft)"
            />
            {/* ripens */}
            <motion.path
              d="M132 104
                 C 135 104, 136 109, 137 113
                 C 138 117, 142 119, 143 124
                 C 144 132, 139 138, 132 138
                 C 125 138, 120 132, 121 124
                 C 122 119, 126 117, 127 113
                 C 128 109, 129 104, 132 104 Z"
              fill="var(--green-mid)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 2.45 }}
            />
            {/* blush */}
            <motion.ellipse
              cx="136"
              cy="127"
              rx="4"
              ry="5"
              fill="var(--pear-blush)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ duration: 0.5, delay: 2.55 }}
            />
            <ellipse cx="127" cy="124" rx="2" ry="3.5" fill="#fff" opacity="0.35" />
          </motion.g>
        </svg>

        <motion.p
          className="loader-caption"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {site.loadingCaption}
        </motion.p>
      </div>
    </motion.div>
  );
}
