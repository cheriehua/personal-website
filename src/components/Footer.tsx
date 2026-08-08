import { motion } from "motion/react";
import Pear from "./Pear";
import useTheme from "../hooks/useTheme";
import { contact, site } from "../data/content";
import "./Footer.css";

export default function Footer() {
  const theme = useTheme();
  const asleep = theme === "night";

  return (
    <footer className="section footer" id="contact">
      <p className="section-kicker">{contact.kicker}</p>
      <h2 className="section-title">{contact.title}</h2>
      <p className="section-blurb footer-blurb">{contact.blurb}</p>

      <div className="footer-links">
        {contact.links.map((link, i) => (
          <motion.a
            key={link.label}
            href={link.href}
            className="leaf-link"
            {...(link.href.startsWith("http") || link.href.endsWith(".pdf")
              ? { target: "_blank", rel: "noreferrer" }
              : {})}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, type: "spring", bounce: 0.4, duration: 0.7 }}
            whileHover={{ y: -4, rotate: -2 }}
          >
            <LeafIcon /> {link.label}
          </motion.a>
        ))}
      </div>

      {/* the end of the garden: the pear naps at night, wakes up by day */}
      <div className="footer-garden" aria-hidden="true">
        <motion.div
          key={asleep ? "asleep" : "awake"}
          className={`footer-sleeping-pear ${asleep ? "is-asleep" : "is-awake"}`}
          initial={asleep ? { rotate: 40, y: -24 } : { rotate: 0, y: 0 }}
          animate={
            asleep
              ? { rotate: 66, y: -24 }
              : { rotate: 0, y: [0, -5, 0] }
          }
          transition={
            asleep
              ? { type: "spring", bounce: 0.35, duration: 0.8 }
              : {
                  rotate: { type: "spring", bounce: 0.4, duration: 0.8 },
                  y: { repeat: Infinity, duration: 2.6, ease: "easeInOut" },
                }
          }
        >
          <Pear size={38} face={asleep ? "asleep" : "awake"} />
          {asleep && <span className="footer-zzz">z z z</span>}
        </motion.div>
        <div className="footer-ground" />
      </div>

      <p className="footer-note">
        planted with care by {site.name} · {new Date().getFullYear()} 🍐
      </p>
    </footer>
  );
}

function LeafIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 20 C 4 10, 10 4, 20 4 C 20 14, 14 20, 4 20 Z"
        fill="currentColor"
        opacity="0.9"
      />
      <path d="M6 18 C 10 13, 13 10, 17 7" stroke="var(--bg)" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}
