import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { WORK, WorkItem } from "../data/content";
import FlowField from "../components/FlowField";
import LiveCommit from "../components/LiveCommit";
import WorkModal from "../components/WorkModal";
import "./work.css";

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EASE_CURTAIN: [number, number, number, number] = [0.87, 0, 0.13, 1];

const PREVIEW_W = 1280;

function SitePreview({ url, label, poster }: { url: string; label: string; poster?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [live, setLive] = useState(false);
  // A whole site in an iframe shares the tab's memory on iOS and crashed
  // phone Safari, so phones and tablets get the screenshot only.
  const [embed] = useState(() => !poster || matchMedia("(hover: hover) and (min-width: 901px)").matches);
  useEffect(() => {
    const el = box.current;
    if (!el || !embed) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / PREVIEW_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, [embed]);
  const host = new URL(url).host;
  return (
    <div className="site-preview">
      <a className="site-preview-bar" href={url} target="_blank" rel="noreferrer">
        <i /><i /><i />
        <span>{host}</span>
        <b aria-hidden="true">Open ↗</b>
        <span className="sr-only">, opens {label} in a new tab</span>
      </a>
      <div className="site-preview-view" ref={box}>
        {/* A screenshot shows at once; the live site fades in over it after it
            loads and finishes its own intro animation. */}
        {poster && (
          <img
            className="site-preview-poster"
            src={`${import.meta.env.BASE_URL}${poster}`}
            alt=""
            aria-hidden="true"
          />
        )}
        {scale > 0 && (
          <iframe
            src={url}
            title={`${label} live preview`}
            loading="lazy"
            onLoad={() => window.setTimeout(() => setLive(true), 1800)}
            className={live || !poster ? "live" : undefined}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
            style={{ width: PREVIEW_W, height: `${100 / scale}%`, transform: `scale(${scale})` }}
          />
        )}
      </div>
    </div>
  );
}

/** Plays only while on screen; under reduced motion it stays on the poster. */
function PhoneVideo({ src, poster, label }: { src: string; poster?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);
  const base = import.meta.env.BASE_URL;
  return (
    <video
      ref={ref}
      className="work-video"
      src={`${base}${src}`}
      poster={poster ? `${base}${poster}` : undefined}
      muted
      loop
      playsInline
      preload="none"
      aria-label={`${label} app screen recording`}
    />
  );
}

function WorkCard({ p, onOpen }: { p: WorkItem; onOpen: () => void }) {
  const reduce = useReducedMotion();

  return (
    <article className="work-item">
      <motion.div
        className="work-media"
        initial={reduce ? false : "hidden"}
        whileInView={reduce ? undefined : "show"}
        viewport={{ once: true, amount: 0.15 }}
      >
        <motion.div
          className="work-curtain"
          variants={{
            hidden: { clipPath: "inset(100% 0 0 0)" },
            show: { clipPath: "inset(0% 0 0 0)" },
          }}
          transition={{ duration: 0.7, ease: EASE_CURTAIN }}
        >
          {p.preview ? (
            <SitePreview url={p.preview} label={p.name} poster={p.poster} />
          ) : p.video ? (
            <PhoneVideo src={p.video} poster={p.poster} label={p.name} />
          ) : (
            <FlowField seed={p.seed} tint={p.tint} label={p.name} />
          )}
        </motion.div>
      </motion.div>

      <motion.div
        className="work-text"
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.1 }}
      >
        <div className="work-row">
          <h3 className="work-name">
            {p.link ? (
              <a href={p.link} target="_blank" rel="noreferrer">
                {p.name} <span className="work-arrow">↗</span>
              </a>
            ) : (
              p.name
            )}
          </h3>
          <span className="work-year">{p.year}</span>
        </div>
        <p className="work-kind">{p.kind}</p>
        <p className="work-desc">{p.desc}</p>
        {p.stack.length > 0 && <p className="work-stack">{p.stack.join(" / ")}</p>}
        {p.liveRepo && <LiveCommit repo={p.liveRepo} />}
        {p.preview ? (
          <a className="work-case" href={p.preview} target="_blank" rel="noreferrer">
            Visit live site ↗
          </a>
        ) : (
          <div className="work-actions">
            <button className="work-case" onClick={onOpen}>
              Detailed work
            </button>
            {p.link?.includes("github.com") && (
              <a className="work-case" href={p.link} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            )}
          </div>
        )}
      </motion.div>
    </article>
  );
}

const slugOf = (n: string) =>
  n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function Work() {
  const reduce = useReducedMotion();
  const [selected, setSelected] = useState<WorkItem | null>(null);

  // Case studies are deep-linkable: #work/<slug>. openItem pushes exactly one
  // history entry and closeItem unwinds it with history.back(), so Back never
  // reopens a closed modal and history never grows across open/close cycles.
  const pushedEntry = useRef(false);

  useEffect(() => {
    let first = true;
    const syncFromHash = () => {
      const m = window.location.hash.match(/^#work\/(.+)$/);
      const item = m ? WORK.find((w) => !w.preview && slugOf(w.name) === m[1]) : undefined;
      // Any traversal or manual hash edit means our pushed entry is gone.
      pushedEntry.current = false;
      setSelected(item ?? null);
      if (item && first) {
        document.getElementById("work")?.scrollIntoView();
      }
      first = false;
    };
    syncFromHash();
    window.addEventListener("popstate", syncFromHash);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.removeEventListener("popstate", syncFromHash);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, []);

  const openItem = (p: WorkItem) => {
    setSelected(p);
    history.pushState(null, "", `#work/${slugOf(p.name)}`);
    pushedEntry.current = true;
  };

  const closeItem = () => {
    setSelected(null);
    if (pushedEntry.current) {
      pushedEntry.current = false;
      history.back();
    } else if (window.location.hash.startsWith("#work/")) {
      // Opened via direct deep link: no entry of ours to unwind.
      history.replaceState(null, "", "#work");
    }
  };

  return (
    <section id="work" className="work">
      <div className="container">
        <div className="h2-mask">
          <motion.h2
            initial={reduce ? false : { y: "110%" }}
            whileInView={reduce ? undefined : { y: "0%" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: EASE_OUT }}
          >
            Selected work
          </motion.h2>
        </div>

        <div className="work-grid">
          {WORK.map((p) => (
            <WorkCard key={p.name} p={p} onOpen={() => openItem(p)} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <WorkModal item={selected} onClose={closeItem} />}
      </AnimatePresence>
    </section>
  );
}
