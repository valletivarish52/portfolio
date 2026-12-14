import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "framer-motion";
import { AWARD, CERTS, EDUCATION, PROFILE, STACK_LINE } from "../data/content";
import LiveCommit from "../components/LiveCommit";
import "./about.css";

const STATEMENT =
  "I work on Axis Max Life's policy platforms: setting up new insurance products, searching policies, and bringing lapsed policies back. Most of my time goes into the parts customers never see, like slow queries and what happens when a call fails.";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const CURTAIN: [number, number, number, number] = [0.87, 0, 0.13, 1];
const BASE = import.meta.env.BASE_URL;

function CertList() {
  const [hover, setHover] = useState<string | null>(null);
  const card = useRef<HTMLDivElement>(null);

  const move = (e: React.MouseEvent) => {
    const el = card.current;
    if (!el) return;
    const w = el.offsetWidth;
    const x = e.clientX + 24 + w > window.innerWidth ? e.clientX - 24 - w : e.clientX + 24;
    el.style.translate = `${x}px ${e.clientY - 90}px`;
  };

  return (
    <>
      <ul onMouseMove={move} onMouseLeave={() => setHover(null)}>
        {CERTS.map((c) => (
          <li key={c.url} onMouseEnter={() => setHover(c.img)}>
            <a href={c.url} target="_blank" rel="noreferrer">
              {c.name} <span aria-hidden="true">↗</span>
            </a>
            <span>{c.issuer}</span>
            <span>{c.date}</span>
          </li>
        ))}
      </ul>
      {createPortal(
        <div ref={card} className={`cert-peek${hover ? " on" : ""}`} aria-hidden="true">
          {CERTS.map((c) => (
            <img
              key={c.img}
              src={`${BASE}images/${c.img}`}
              alt=""
              className={c.img === hover ? "on" : undefined}
            />
          ))}
        </div>,
        document.body
      )}
    </>
  );
}

export default function About() {
  const reduce = useReducedMotion();
  const words = STATEMENT.split(" ");

  const fadeUp = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.3 },
          transition: { duration: 0.7, delay, ease: EASE },
        };

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-grid">
          <div>
            {reduce ? (
              <p className="about-statement">{STATEMENT}</p>
            ) : (
              <p className="about-statement">
                {words.map((word, i) => (
                  <motion.span
                    key={`${word}-${i}`}
                    initial={{ opacity: 0.12 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                      duration: 0.5,
                      delay: i * 0.02,
                      ease: "easeOut",
                    }}
                  >
                    {word}
                    {i < words.length - 1 ? " " : ""}
                  </motion.span>
                ))}
              </p>
            )}
            <motion.p className="about-stack" {...fadeUp(0.1)}>
              {STACK_LINE}
            </motion.p>
            <motion.p className="about-dsa" {...fadeUp(0.15)}>
              DSA practice on{" "}
              <a href={PROFILE.links.leetcode} target="_blank" rel="noreferrer">
                LeetCode
              </a>
              , solutions committed to{" "}
              <a
                href="https://github.com/valletivarish/leetcode"
                target="_blank"
                rel="noreferrer"
              >
                valletivarish/leetcode ↗
              </a>
              <LiveCommit repo="valletivarish/leetcode" />
            </motion.p>
          </div>

          <motion.figure
            className="about-photo"
            initial={reduce ? false : "hidden"}
            whileInView={reduce ? undefined : "show"}
            viewport={{ once: true, amount: 0.3 }}
          >
            {/* The curtain clips the image, not the figure: a fully clipped
                figure never reports itself in view, so it would stay hidden. */}
            <motion.img
              src={`${BASE}images/varish.jpg`}
              alt="Portrait of Varish Valleti"
              width="434"
              height="512"
              variants={{
                hidden: { clipPath: "inset(100% 0 0 0)" },
                show: { clipPath: "inset(0% 0 0 0)" },
              }}
              transition={{ duration: 0.9, ease: CURTAIN }}
            />
          </motion.figure>
        </div>

        <div className="about-award-band">
          <motion.p className="about-award" {...fadeUp(0)}>
            {AWARD}
          </motion.p>
          <motion.p className="about-education" {...fadeUp(0.05)}>
            {EDUCATION.degree}, {EDUCATION.school}, {EDUCATION.period}
          </motion.p>
          <motion.div className="about-certs" {...fadeUp(0.08)}>
            <p className="about-certs-label">Certifications</p>
            <CertList />
          </motion.div>
          <div className="about-award-media">
            <motion.img
              src={`${BASE}images/award-ceremony.jpg`}
              alt="Varish receiving the Excellence Award on stage at Axis Max Life"
              loading="lazy"
              width="1600"
              height="1200"
              {...fadeUp(0.1)}
            />
            <motion.img
              src={`${BASE}images/award-trophy.jpg`}
              alt="Excellence Award trophy presented to Valleti Varish"
              loading="lazy"
              width="900"
              height="1599"
              {...fadeUp(0.2)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
