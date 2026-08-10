import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Pear from "./Pear";
import { projects, type Project } from "../data/content";
import "./PearTree.css";

const PEAR_SPOTS = [
  { left: "24%", top: "30%" },
  { left: "58%", top: "18%" },
  { left: "42%", top: "46%" },
  { left: "70%", top: "42%" },
];

export default function PearTree() {
  const [selected, setSelected] = useState(0);

  return (
    <section className="section orchard" id="projects">
      <div className="section-head">
        <p className="section-kicker">The Products</p>
        <h2 className="section-title">Projects</h2>
        <p className="section-blurb">
          Each pear on this tree is something I've built. Pick one to take a
          closer look.
        </p>
      </div>

      <div className="orchard-layout">
        {/* the tree (hidden on small screens) */}
        <div className="tree-wrap">
          <TreeSvg />
          {projects.slice(0, PEAR_SPOTS.length).map((project, i) => (
            <motion.button
              key={project.title}
              className={`tree-pear ${selected === i ? "is-selected" : ""}`}
              style={PEAR_SPOTS[i]}
              onClick={() => setSelected(i)}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ type: "spring", bounce: 0.5, duration: 0.7, delay: 0.5 + i * 0.12 }}
              whileHover={{ scale: 1.15, rotate: -4 }}
              whileTap={{ scale: 0.92 }}
              aria-label={`Show project: ${project.title}`}
              aria-pressed={selected === i}
            >
              <Pear size={52} ripeness={selected === i ? 1 : 0} />
            </motion.button>
          ))}
        </div>

        {/* the picked pear's story */}
        <div className="orchard-detail">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <ProjectCard project={projects[selected]} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* mobile fallback: a tidy basket of pears */}
      <div className="orchard-grid">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className="project-card-pear" aria-hidden="true">
        <Pear size={34} />
      </div>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-desc">{project.description}</p>
      <ul className="project-tags">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <div className="project-links">
        {project.link && (
          <a href={project.link} target="_blank" rel="noreferrer">
            Live site <span aria-hidden="true">↗</span>
          </a>
        )}
        {project.repo && (
          <a href={project.repo} target="_blank" rel="noreferrer">
            Code <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );
}

function TreeSvg() {
  return (
    <motion.svg
      viewBox="0 0 420 480"
      className="tree-svg"
      aria-hidden="true"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      {/* trunk */}
      <motion.path
        d="M210 470 C 206 420, 214 380, 208 330 C 204 296, 210 270, 210 240
           M208 330 C 180 300, 150 290, 128 288
           M209 300 C 240 272, 272 262, 296 262"
        stroke="var(--soil)"
        strokeWidth="16"
        strokeLinecap="round"
        fill="none"
        variants={{
          hidden: { pathLength: 0 },
          show: { pathLength: 1, transition: { duration: 1, ease: "easeInOut" } },
        }}
      />
      {/* canopy */}
      {[
        { cx: 120, cy: 220, r: 85, fill: "var(--green-soft)", delay: 0.35 },
        { cx: 300, cy: 200, r: 92, fill: "var(--green-soft)", delay: 0.45 },
        { cx: 210, cy: 140, r: 95, fill: "var(--green-mid)", delay: 0.55 },
        { cx: 165, cy: 250, r: 70, fill: "var(--green-mid)", delay: 0.62 },
        { cx: 265, cy: 260, r: 65, fill: "var(--green-accent)", delay: 0.7 },
      ].map((blob, i) => (
        <motion.circle
          key={i}
          cx={blob.cx}
          cy={blob.cy}
          r={blob.r}
          fill={blob.fill}
          opacity={0.85}
          variants={{
            hidden: { scale: 0 },
            show: {
              scale: 1,
              transition: { type: "spring", bounce: 0.4, duration: 0.8, delay: blob.delay },
            },
          }}
          style={{ originX: 0.5, originY: 0.5 }}
        />
      ))}
      {/* grass tufts at the base */}
      <path d="M150 470 C 154 458, 158 456, 160 470 Z" fill="var(--green-mid)" />
      <path d="M262 470 C 266 456, 271 454, 274 470 Z" fill="var(--green-mid)" />
      <path d="M180 472 C 183 462, 186 461, 188 472 Z" fill="var(--green-accent)" />
    </motion.svg>
  );
}
