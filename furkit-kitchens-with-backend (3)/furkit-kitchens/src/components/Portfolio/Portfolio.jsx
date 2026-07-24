import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "../common/Reveal.jsx";
import useTilt from "../common/useTilt.js";
import "./Portfolio.css";
import img1 from "../../Images/image 1.webp";
import img2 from "../../Images/image 2.webp";
import img3 from "../../Images/image 3.webp";
import img4 from "../../Images/image 4.webp";
import img5 from "../../Images/image 5.webp";
import img6 from "../../Images/image 6.webp";
import img7 from "../../Images/image 7.webp";
import img8 from "../../Images/image 8.webp";
import img9 from "../../Images/image 9.webp";
import img10 from "../../Images/image10.webp";
import img11 from "../../Images/image11.webp";
import img12 from "../../Images/image12.webp";
import img13 from "../../Images/image 13.webp";
import img14 from "../../Images/image 14.webp";
import img15 from "../../Images/image 15.webp";
import img16 from "../../Images/image 16.webp";
import img17 from "../../Images/image 17.webp";
import img18 from "../../Images/image 18.webp";
import img19 from "../../Images/image19.webp";
import img20 from "../../Images/image20.webp";
import img21 from "../../Images/image21.webp";


// Titles now reflect the finish that's actually printed on each photo's
// own banner (Wooden / Glossy / Matt) rather than a generic "Kitchen N".
// The plaque index number below still keeps every tile uniquely numbered.
const PROJECTS = [
  { title: "Luxury Kitchen", tag: "Bespoke Build", category: "Luxury", image: img1 },
  { title: "Luxury Kitchen", tag: "Bespoke Build", category: "Luxury", image: img2 },
  { title: "Luxury Kitchen", tag: "Bespoke Build", category: "Luxury", image: img3 },
  { title: "Wooden Kitchen", tag: "Bespoke Build", category: "Wooden", image: img4 },
  { title: "Wooden Kitchen", tag: "Bespoke Build", category: "Wooden", image: img5 },
  { title: "Wooden Kitchen", tag: "Bespoke Build", category: "Wooden", image: img6 },
  { title: "Wooden Kitchen", tag: "Bespoke Build", category: "Wooden", image: img7 },
  { title: "Wooden Kitchen", tag: "Bespoke Build", category: "Wooden", image: img8 },
  { title: "Wooden Kitchen", tag: "Bespoke Build", category: "Wooden", image: img9 },
  { title: "Luxury Kitchen", tag: "Bespoke Build", category: "Luxury", image: img10 },
  { title: "Luxury Kitchen", tag: "Bespoke Build", category: "Luxury", image: img11 },
  { title: "Luxury Kitchen", tag: "Bespoke Build", category: "Luxury", image: img12 },
  { title: "Glossy Kitchen", tag: "Bespoke Build", category: "Glossy", image: img13 },
  { title: "Glossy Kitchen", tag: "Bespoke Build", category: "Glossy", image: img14 },
  { title: "Glossy Kitchen", tag: "Bespoke Build", category: "Glossy", image: img15 },
  { title: "Matt Kitchen", tag: "Bespoke Build", category: "Matt", image: img16 },
  { title: "Matt Kitchen", tag: "Bespoke Build", category: "Matt", image: img17 },
  { title: "Matt Kitchen", tag: "Bespoke Build", category: "Matt", image: img18 },
  { title: "Matt Kitchen", tag: "Bespoke Build", category: "Matt", image: img19 },
  { title: "Matt Kitchen", tag: "Bespoke Build", category: "Matt", image: img20 },
  { title: "Matt Kitchen", tag: "Bespoke Build", category: "Matt", image: img21 },
];

export default function Portfolio() {
  const [activeIndex, setActiveIndex] = useState(null);
  const isOpen = activeIndex !== null;
  const active = isOpen ? PROJECTS[activeIndex] : null;

  const close = useCallback(() => setActiveIndex(null), []);
  const next = useCallback(
    () => setActiveIndex((i) => (i === null ? i : (i + 1) % PROJECTS.length)),
    []
  );
  const prev = useCallback(
    () => setActiveIndex((i) => (i === null ? i : (i - 1 + PROJECTS.length) % PROJECTS.length)),
    []
  );

  // Keyboard navigation for the lightbox
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close, next, prev]);

  return (
    <section id="portfolio" className="section portfolio">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Portfolio</span>
          <h2 className="section-title">
            A selection of <em>finished</em> rooms.
          </h2>
          <p className="section-sub">
            Every kitchen here was designed, built and installed in-house.
            Select a piece to see it in full.
          </p>
        </Reveal>

        <div className="portfolio__gallery">
          {PROJECTS.map((p, i) => (
            <Reveal
              key={`${p.title}-${i}`}
              delay={(i % 4) * 0.08}
              y={30}
              className="portfolio__slot"
            >
              <PortfolioTile
                project={p}
                index={i}
                onOpen={() => setActiveIndex(i)}
              />
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
          >
            <button
              className="lightbox__nav lightbox__nav--prev"
              onClick={(e) => { e.stopPropagation(); prev(); }}
              aria-label="Previous project"
            >
              <svg viewBox="0 0 24 24" fill="none"><path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                className="lightbox__panel"
                initial={{ scale: 0.94, opacity: 0, x: 24 }}
                animate={{ scale: 1, opacity: 1, x: 0 }}
                exit={{ scale: 0.96, opacity: 0, x: -24 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={active.image}
                  alt={active.title}
                  className="lightbox__image"
                />
                <button className="lightbox__close" onClick={close} aria-label="Close preview">
                  ✕
                </button>
                <div className="lightbox__caption">
                  <span className="eyebrow">{active.tag}</span>
                  <h3>{active.title}</h3>
                </div>
                <span className="lightbox__count">
                  {String(activeIndex + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
                </span>
              </motion.div>
            </AnimatePresence>

            <button
              className="lightbox__nav lightbox__nav--next"
              onClick={(e) => { e.stopPropagation(); next(); }}
              aria-label="Next project"
            >
              <svg viewBox="0 0 24 24" fill="none"><path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function PortfolioTile({ project, index, onOpen }) {
  const tiltRef = useTilt(3);
  return (
    <motion.button
      className="portfolio__item"
      ref={tiltRef}
      onClick={onOpen}
      aria-label={`Open ${project.title} preview`}
      whileHover="hover"
      initial="rest"
      animate="rest"
    >
      <span className="portfolio__frame">
        <span className="portfolio__corner portfolio__corner--tl" aria-hidden="true" />
        <span className="portfolio__corner portfolio__corner--tr" aria-hidden="true" />
        <span className="portfolio__corner portfolio__corner--bl" aria-hidden="true" />
        <span className="portfolio__corner portfolio__corner--br" aria-hidden="true" />

        <span className="portfolio__mat">
          <motion.img
            src={project.image}
            alt={project.title}
            className="portfolio__image"
            variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.span
            className="portfolio__sheen"
            aria-hidden="true"
            variants={{ rest: { x: "-120%" }, hover: { x: "120%" } }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.span
            className="portfolio__zoom"
            aria-hidden="true"
            variants={{ rest: { opacity: 0, scale: 0.85 }, hover: { opacity: 1, scale: 1 } }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <svg viewBox="0 0 24 24" fill="none">
              <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.4" />
              <path d="M20 20l-4.5-4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M10.5 7.5v6M7.5 10.5h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </motion.span>
        </span>
      </span>

      <span className="portfolio__plaque">
        <span className="portfolio__plaque-index">{String(index + 1).padStart(2, "0")}</span>
        <span className="portfolio__plaque-divider" aria-hidden="true" />
        <span className="portfolio__plaque-text">
          <span className="portfolio__title">{project.title}</span>
          <span className="portfolio__tag">{project.tag}</span>
        </span>
      </span>
    </motion.button>
  );
}
