import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PROFILE, RESUME_FILE } from "../data/content";
import "./contact.css";

function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    if (copied) return;
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = PROFILE.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      className={`contact-copy${copied ? " copied" : ""}`}
      onClick={copy}
      aria-live="polite"
    >
      {copied ? "Copied ✓" : "Copy email"}
    </button>
  );
}

function HyderabadClock() {
  const fmt = () =>
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = window.setInterval(() => setTime(fmt()), 15000);
    return () => window.clearInterval(id);
  }, []);
  return <time>{time} IST</time>;
}

function toTop(e: React.MouseEvent) {
  const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number) => void } }).__lenis;
  if (!lenis) return;
  e.preventDefault();
  lenis.scrollTo(0);
}

function SiteFooter() {
  const ext = { target: "_blank", rel: "noreferrer" };
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <p className="footer-name">Varish Valleti</p>
          <p className="footer-bio">
            Backend engineer at Monocept, building insurance systems for Axis Max Life.
          </p>
          <p className="footer-now">
            <i aria-hidden="true" />
            <span>
              <HyderabadClock /> in Hyderabad · open to full-time backend roles
            </span>
          </p>
        </div>

        <nav className="footer-cols" aria-label="Footer">
          <div>
            <p className="footer-label">Elsewhere</p>
            <a href={PROFILE.links.github} {...ext}>GitHub ↗</a>
            <a href={PROFILE.links.linkedin} {...ext}>LinkedIn ↗</a>
            <a href={PROFILE.links.leetcode} {...ext}>LeetCode ↗</a>
          </div>
          <div>
            <p className="footer-label">Direct</p>
            <a href={`mailto:${PROFILE.email}`}>Email</a>
            <a href={`tel:${PROFILE.phone.replace(/ /g, "")}`}>Call</a>
            <a href={`${import.meta.env.BASE_URL}${RESUME_FILE}`} download>Résumé ↓</a>
          </div>
          <div>
            <p className="footer-label">Site</p>
            <a href="#work">Work</a>
            <a href="https://github.com/valletivarish52/portfolio" {...ext}>Source ↗</a>
            <a href="#top" onClick={toTop}>Back to top ↑</a>
          </div>
        </nav>
      </div>

      <div className="footer-base">
        <span>© 2026 Varish Valleti</span>
        <span>Designed and built by me in React and TypeScript · Updated {__BUILD_DATE__}</span>
      </div>

      <div className="footer-mark" aria-hidden="true">
        <span>Varish</span>
      </div>
    </footer>
  );
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function Contact() {
  const reduce = useReducedMotion();

  const reveal = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 40 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.4 },
        transition: { duration: 0.8, ease: EASE },
      };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <p className="contact-status">
          Open to full-time backend roles. I'm in Hyderabad and open to relocating.
        </p>
        <div className="h2-mask">
          <motion.h2
            className="contact-intro"
            initial={reduce ? false : { y: "110%" }}
            whileInView={reduce ? undefined : { y: "0%" }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            If you're hiring a backend engineer, email me.
          </motion.h2>
        </div>

        <motion.a
          href={`mailto:${PROFILE.email}`}
          className="contact-email"
          {...reveal}
        >
          {PROFILE.email}
        </motion.a>

        <CopyEmail />

        <SiteFooter />
      </div>
    </section>
  );
}
