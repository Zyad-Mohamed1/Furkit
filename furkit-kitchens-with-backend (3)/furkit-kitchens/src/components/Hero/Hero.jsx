import { useRef, useState } from "react";
import { motion } from "framer-motion";
import useMagnetic from "../common/useMagnetic.js";
import ConsultationModal from "../common/ConsultationModal.jsx";
import heroBg from "../../Images/Background images.png";
import "./Hero.css";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const sceneRef = useRef(null);
  const portfolioBtnRef = useMagnetic(0.25);
  const consultBtnRef = useMagnetic(0.25);
  const [modalOpen, setModalOpen] = useState(false);

  // subtle mouse-parallax on the backdrop planes + cursor-follow spotlight
  const handleMouseMove = (e) => {
    const el = sceneRef.current;
    if (!el) return;
    const { innerWidth, innerHeight } = window;
    const x = (e.clientX / innerWidth - 0.5) * 2;
    const y = (e.clientY / innerHeight - 0.5) * 2;
    el.style.setProperty("--mx", x.toFixed(3));
    el.style.setProperty("--my", y.toFixed(3));
    el.style.setProperty("--spot-x", `${e.clientX}px`);
    el.style.setProperty("--spot-y", `${e.clientY}px`);
  };

  return (
    <section id="top" className="hero" onMouseMove={handleMouseMove}>
      <div className="hero__scene" ref={sceneRef} aria-hidden="true">
        <div
          className="hero__photo-bg"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div
          className="hero__photo-fit"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="hero__plane hero__plane--back" />
        <div className="hero__plane hero__plane--mid" />
        <div className="hero__spotlight" />
        <div className="hero__orb hero__orb--a" />
        <div className="hero__orb hero__orb--b" />
        <div className="hero__grain" />
      </div>

      <div className="hero__overlay" aria-hidden="true" />

      <motion.div
        className="hero__content container"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.span variants={item} className="eyebrow eyebrow--hero">
          Bespoke Kitchen Atelier <span className="eyebrow__estd">· Est. 2025</span>
        </motion.span>

        <motion.h1 className="hero__title">
          {"Kitchens, joined".split(" ").map((word, i) => (
            <motion.span
              key={word}
              className="hero__word"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}&nbsp;
            </motion.span>
          ))}
          <br />
          {"with".split(" ").map((word) => (
            <motion.span
              key={word}
              className="hero__word"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.67, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}&nbsp;
            </motion.span>
          ))}
          <motion.em
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            precision
          </motion.em>
          .
        </motion.h1>

        <motion.p variants={item} className="hero__tagline">
          Quiet luxury. Bold design.
        </motion.p>

        <motion.p variants={item} className="hero__desc">
          Furkit Kitchens is a bespoke joinery atelier designing and
          hand-building made-to-measure kitchens for discerning homes.
          Every layout is drawn around how you actually live, every joint
          is cut and finished by hand, and every kitchen is installed by
          the same craftsmen who built it — from first sketch to final
          walkthrough.
        </motion.p>

        <motion.div variants={item} className="hero__actions">
          <button
            type="button"
            className="btn btn-gold"
            ref={consultBtnRef}
            onClick={() => setModalOpen(true)}
          >
            Book Your Free Consultation
          </button>

          <a href="#portfolio" className="btn btn-ghost" ref={portfolioBtnRef}>
            View Portfolio
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        aria-label="Scroll to About section"
      >
        <span className="hero__scroll-line" />
        <span className="hero__scroll-label">Scroll</span>
      </motion.a>

      <ConsultationModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
