import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "../common/Reveal.jsx";
import "./Testimonials.css";

// ─────────────────────────────────────────────────────────────────────
// HOW TO ADD REAL REVIEWS
// 1. Create src/Images/testimonials/ and drop your screenshots in there
//    (Google review, WhatsApp message, DM — whatever you've got).
// 2. Import each one at the top of this file, e.g.:
//      import review1 from "../../Images/testimonials/review1.jpg";
// 3. Replace the matching `image: null` below with the imported name.
// 4. Add or remove entries freely — the slider adapts to however many
//    you give it. Until an image is added, that slide shows a
//    placeholder so the layout still looks intentional.
// Tip: crop screenshots to roughly a 4:5 portrait ratio before adding —
// the card fills edge-to-edge (object-fit: cover), so a consistent
// ratio keeps every slide framed the same way.
// ─────────────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  { image: null },
  { image: null },
  { image: null },
];

export default function Testimonials() {
  const [[index, direction], setState] = useState([0, 1]);
  const [paused, setPaused] = useState(false);

  const go = useCallback((dir) => {
    setState(([i]) => [(i + dir + TESTIMONIALS.length) % TESTIMONIALS.length, dir]);
  }, []);

  const goTo = (i) => {
    setState(([current]) => [i, i > current ? 1 : -1]);
  };

  // Auto-advance the slider — pauses on hover/focus so people can read
  // whichever screenshot they're on.
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => go(1), 3000);
    return () => clearInterval(id);
  }, [paused, go]);

  const active = TESTIMONIALS[index];

  const slideVariants = {
    enter: (dir) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (dir) => ({ opacity: 0, x: dir > 0 ? -60 : 60 }),
  };

  return (
    <section id="testimonials" className="section testimonials">
      <div className="container">
        <Reveal className="section-head section-head--center">
          <span className="eyebrow">Testimonials</span>
          <h2 className="section-title">
            Trusted by the homes we've <em>built</em> for.
          </h2>
        </Reveal>

        <div
          className="testimonials__stage"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <button
            type="button"
            className="testimonials__arrow testimonials__arrow--prev"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
          >
            ‹
          </button>

          <div className="testimonials__col">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.figure
                key={index}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="testimonials__card"
              >
                {active.image ? (
                  <img
                    src={active.image}
                    alt={`Client review ${index + 1}`}
                    className="testimonials__image"
                  />
                ) : (
                  <div className="testimonials__placeholder">
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.3" />
                      <circle cx="8.5" cy="9.5" r="1.6" stroke="currentColor" strokeWidth="1.3" />
                      <path d="M4 16l5-5 4 4 3-3 4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>Add review screenshot</span>
                  </div>
                )}
              </motion.figure>
            </AnimatePresence>

            <div className="testimonials__dots" role="tablist" aria-label="Testimonial navigation">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`testimonials__dot ${i === index ? "is-active" : ""}`}
                  onClick={() => goTo(i)}
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            className="testimonials__arrow testimonials__arrow--next"
            onClick={() => go(1)}
            aria-label="Next testimonial"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
