import { motion } from "motion/react";
import { skills, type Skill } from "../data/content";
import "./GardenBed.css";

export default function GardenBed() {
  return (
    <section className="section garden" id="skills">
      <div className="section-head">
        <p className="section-kicker">The Tools</p>
        <h2 className="section-title">Skills</h2>
        <p className="section-blurb">
          These are the tools I use every day. Hover over a plant to see how it's
          doing.
        </p>
      </div>

      <div className="garden-bed" role="list">
        {skills.map((skill, i) => (
          <PlantSkill key={skill.name} skill={skill} index={i} />
        ))}
      </div>
      <div className="garden-soil" aria-hidden="true" />
    </section>
  );
}

function PlantSkill({ skill, index }: { skill: Skill; index: number }) {
  return (
    <motion.div
      role="listitem"
      className="plant"
      initial={{ scaleY: 0.05, scaleX: 0.5, opacity: 0 }}
      whileInView={{ scaleY: 1, scaleX: 1, opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        type: "spring",
        bounce: 0.45,
        duration: 1,
        delay: index * 0.09,
      }}
      style={{ originY: 1 }}
    >
      <button className="plant-btn" type="button" aria-label={`${skill.name}: ${skill.note}`}>
        <span className="plant-tooltip" aria-hidden="true">
          {skill.note}
        </span>
        <span className="plant-svg">
          <PlantSvg variant={skill.variant} growth={skill.growth} />
        </span>
        <span className="plant-name">{skill.name}</span>
      </button>
    </motion.div>
  );
}

function PlantSvg({ variant, growth }: { variant: Skill["variant"]; growth: number }) {
  const h = Math.round(130 * growth);
  const w = Math.round((60 / 110) * h);
  const common = { width: w, height: h, viewBox: "0 0 60 110", "aria-hidden": true as const };

  switch (variant) {
    case "sprout":
      return (
        <svg {...common}>
          <path d="M30 110 C 28 90, 33 72, 30 52" stroke="var(--green-accent)" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M30 74 C 18 68, 8 70, 4 77 C 12 86, 25 84, 30 74 Z" fill="var(--green-mid)" />
          <path d="M31 58 C 43 52, 53 54, 57 61 C 49 70, 36 68, 31 58 Z" fill="var(--green-soft)" />
        </svg>
      );
    case "tulip":
      return (
        <svg {...common}>
          <path d="M30 110 L 30 52" stroke="var(--green-accent)" strokeWidth="4" strokeLinecap="round" />
          <path d="M30 92 C 20 86, 10 88, 6 94 C 14 102, 26 100, 30 92 Z" fill="var(--green-mid)" />
          <path d="M18 36 C 18 24, 24 18, 30 26 C 36 18, 42 24, 42 36 C 42 48, 36 54, 30 54 C 24 54, 18 48, 18 36 Z" fill="var(--pear-blush)" />
          <path d="M27 24 C 29 18, 31 18, 33 24 L 32 34 L 28 34 Z" fill="var(--pear-blush)" opacity="0.85" />
        </svg>
      );
    case "fern":
      return (
        <svg {...common}>
          <path d="M30 110 C 26 85, 34 60, 28 38" stroke="var(--green-accent)" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M29 94 C 18 90, 10 92, 6 98 C 14 105, 26 102, 29 94 Z" fill="var(--green-mid)" />
          <path d="M31 92 C 42 88, 50 90, 54 96 C 46 103, 34 100, 31 92 Z" fill="var(--green-soft)" />
          <path d="M30 72 C 20 68, 12 70, 8 75 C 16 82, 27 80, 30 72 Z" fill="var(--green-soft)" />
          <path d="M30 70 C 40 66, 48 68, 52 73 C 44 80, 33 78, 30 70 Z" fill="var(--green-mid)" />
          <path d="M28 50 C 20 47, 14 48, 11 53 C 18 59, 26 57, 28 50 Z" fill="var(--green-mid)" />
          <path d="M29 48 C 37 44, 43 45, 46 50 C 40 56, 31 55, 29 48 Z" fill="var(--green-soft)" />
        </svg>
      );
    case "sunflower":
      return (
        <svg {...common}>
          <path d="M30 110 C 28 85, 32 55, 30 34" stroke="var(--green-accent)" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M30 80 C 19 74, 9 76, 5 83 C 13 91, 26 89, 30 80 Z" fill="var(--green-mid)" />
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i / 8) * Math.PI * 2;
            return (
              <ellipse
                key={i}
                cx={30 + Math.cos(a) * 13}
                cy={24 + Math.sin(a) * 13}
                rx="5.5"
                ry="8"
                transform={`rotate(${(a * 180) / Math.PI + 90} ${30 + Math.cos(a) * 13} ${24 + Math.sin(a) * 13})`}
                fill="var(--pear-blush)"
              />
            );
          })}
          <circle cx="30" cy="24" r="8.5" fill="var(--soil)" />
        </svg>
      );
    case "bush":
      return (
        <svg {...common}>
          <circle cx="20" cy="90" r="16" fill="var(--green-mid)" />
          <circle cx="40" cy="88" r="17" fill="var(--green-soft)" />
          <circle cx="30" cy="76" r="16" fill="var(--green-accent)" opacity="0.85" />
          <circle cx="24" cy="80" r="2.6" fill="var(--pear-blush)" />
          <circle cx="37" cy="92" r="2.6" fill="var(--pear-blush)" />
          <circle cx="31" cy="66" r="2.6" fill="var(--pear-blush)" />
        </svg>
      );
  }
}
