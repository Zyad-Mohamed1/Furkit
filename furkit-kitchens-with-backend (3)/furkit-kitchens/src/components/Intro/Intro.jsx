import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import logo from "../../Images/Logo.jpeg";
import "./Intro.css";

const WORD = "FURKIT";
const EASE = [0.22, 1, 0.36, 1];

/**
 * Intro — a one-time, full-viewport loading sequence that plays on first
 * paint: the joinery ring draws itself in, the wordmark assembles letter
 * by letter against a live percentage count, then the whole scene splits
 * open like a curtain to reveal the site underneath.
 *
 * Respects prefers-reduced-motion by skipping straight to onFinish.
 */
export default function Intro({ onFinish }) {
  const [percent, setPercent] = useState(0);
  const [phase, setPhase] = useState("loading"); // loading -> exiting
  const doneRef = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      onFinish?.();
      return;
    }

    const totalMs = 1200;
    let start = null;
    let raf;

    const tick = (now) => {
      if (start === null) start = now;
      const t = Math.min(1, Math.max(0, (now - start) / totalMs));
      // ease-out-ish progression so the last few % feel like they "land"
      const eased = 1 - Math.pow(1 - t, 2);
      setPercent(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setPhase("exiting"), 380);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onFinish]);

  useEffect(() => {
    if (phase !== "exiting" || doneRef.current) return;
    doneRef.current = true;
    const t = setTimeout(() => onFinish?.(), 1000);
    return () => clearTimeout(t);
  }, [phase, onFinish]);

  const exiting = phase === "exiting";

  return (
    <div className={`intro ${exiting ? "is-exiting" : ""}`} aria-hidden="true">
      <motion.div
        className="intro__content"
        animate={exiting ? { opacity: 0, scale: 0.92, filter: "blur(6px)" } : { opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <div className="intro__logo-wrap">
          <motion.div
            className="intro__logo-ring"
            initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <motion.img
              src={logo}
              alt="Furkit Kitchens"
              className="intro__logo-img"
              initial={{ opacity: 0, scale: 0.88, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1, delay: 0.15, ease: EASE }}
            />
            <motion.span
              className="intro__logo-glow"
              animate={{ opacity: [0.25, 0.6, 0.25], scale: [1, 1.08, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </div>

        <div className="intro__wordmark" aria-label="Furkit">
          {WORD.split("").map((letter, i) => (
            <motion.span
              key={i}
              className="intro__letter"
              initial={{ opacity: 0, y: 34, rotateX: -60 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.7, delay: 0.35 + i * 0.07, ease: EASE }}
            >
              {letter}
            </motion.span>
          ))}
        </div>

        <motion.span
          className="intro__tagline"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.05, ease: EASE }}
        >
          Bespoke Kitchen Atelier
        </motion.span>

        <motion.div
          className="intro__loading"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9, ease: EASE }}
        >
          <span className="intro__loading-word">Loading</span>
          <span className="intro__loading-dots" aria-hidden="true">
            <motion.span
              className="intro__loading-dot"
              animate={{ opacity: [0.2, 1, 0.2], y: [0, -3, 0] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut", delay: 0 }}
            />
            <motion.span
              className="intro__loading-dot"
              animate={{ opacity: [0.2, 1, 0.2], y: [0, -3, 0] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut", delay: 0.18 }}
            />
            <motion.span
              className="intro__loading-dot"
              animate={{ opacity: [0.2, 1, 0.2], y: [0, -3, 0] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut", delay: 0.36 }}
            />
          </span>
        </motion.div>

        <div className="intro__meter">
          <span className="intro__percent">{String(percent).padStart(2, "0")}%</span>
          <span className="intro__bar">
            <span className="intro__bar-fill" style={{ transform: `scaleX(${percent / 100})` }} />
          </span>
        </div>
      </motion.div>

      <div className="intro__seam" aria-hidden="true" />
      <div className="intro__panel intro__panel--left" />
      <div className="intro__panel intro__panel--right" />
    </div>
  );
}
