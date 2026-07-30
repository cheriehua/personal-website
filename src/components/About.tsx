import { motion } from "motion/react";
import { about } from "../data/content";
import "./About.css";

export default function About() {
  return (
    <section className="section" id="about">
      <motion.div
        className="about-card"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className="about-portrait" aria-hidden="true">
          {/* TODO: replace the emoji with a real photo:
              <img src="/me.jpg" alt="Cherie Hua" /> */}
          <div className="about-portrait-ring">
            <span className="about-portrait-emoji">🧑‍🌾</span>
          </div>
        </div>

        <div className="about-body">
          <p className="section-kicker">{about.kicker}</p>
          <h2 className="section-title">{about.title}</h2>
          {about.paragraphs.map((text, i) => (
            <p key={i} className="about-para">
              {text}
            </p>
          ))}

          <ul className="seed-packets">
            {about.seedPackets.map((packet, i) => (
              <motion.li
                key={packet.label}
                className="seed-packet"
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.09, type: "spring", bounce: 0.5 }}
              >
                <span aria-hidden="true">{packet.emoji}</span> {packet.label}
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
