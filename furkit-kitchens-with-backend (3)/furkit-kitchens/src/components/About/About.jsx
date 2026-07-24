import { motion } from "framer-motion";
import Reveal from "../common/Reveal.jsx";
import useTilt from "../common/useTilt.js";
import "./About.css";
import logo from "../../Images/Logo.jpeg";

const EASE = [0.22, 1, 0.36, 1];

export default function About() {
  const tiltRef = useTilt(5);
  const medallionTiltRef = useTilt(14);

  return (
    <section id="about" className="section about">
      <div className="container about__grid">
        <Reveal className="about__visual">
          <div className="about__frame" ref={tiltRef}>
            {/* slow-rotating joinery ring — echoes the site's compass/dovetail motif */}
            <span className="about__ring about__ring--out" aria-hidden="true" />
            <span className="about__ring about__ring--in" aria-hidden="true" />

            {/* corner brackets, like a framed plaque */}
            <span className="about__corner about__corner--tl" aria-hidden="true" />
            <span className="about__corner about__corner--tr" aria-hidden="true" />
            <span className="about__corner about__corner--bl" aria-hidden="true" />
            <span className="about__corner about__corner--br" aria-hidden="true" />

            <motion.div
              className="about__medallion-pop"
              initial={{ opacity: 0, scale: 0.35, rotate: -50 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1, ease: EASE, delay: 0.15 }}
            >
              <div className="about__medallion-tilt" ref={medallionTiltRef}>
                <motion.div
                  className="about__medallion"
                  animate={{ y: [0, -14, 0], rotateY: [0, -24, 24, 0], rotateZ: [0, -2, 2, 0] }}
                  whileHover={{ scale: 1.08 }}
                  transition={{
                    y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                    rotateY: { duration: 8, repeat: Infinity, ease: "easeInOut" },
                    rotateZ: { duration: 8, repeat: Infinity, ease: "easeInOut" },
                    scale: { duration: 0.4, ease: EASE },
                  }}
                >
                  <img src={logo} alt="Furkit Kitchens Logo" className="about__image" />
                  <span className="about__sheen" aria-hidden="true" />
                </motion.div>
              </div>
            </motion.div>

            <span className="about__caption">The Furkit Mark</span>
          </div>
        </Reveal>

        <div className="about__copy">
          <Reveal>
            <span className="eyebrow">About Furkit</span>
            <h2 className="section-title">
              Where cabinetry becomes <em>craft</em>.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="about__lede">
              Furkit Kitchens began as a small joinery workshop with one rule:
              nothing leaves the bench until the joint is perfect. That rule
              still governs every kitchen we build today.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="about__body">
              We work directly with homeowners and architects to design
              kitchens that hold their shape for decades — solid timber
              carcasses, hand-fitted doors, and hardware chosen to age well.
              Every project is drawn to the millimetre before a single board
              is cut, then installed by the same team that built it.
            </p>
          </Reveal>


        </div>
      </div>
    </section>
  );
}
