import { motion, useScroll, useSpring } from "framer-motion";
import "./ScrollProgress.css";

/**
 * ScrollProgress — a hairline gold bar fixed to the very top of the
 * viewport that fills left-to-right with scroll position. Small detail,
 * but it's the kind of thing luxury sites use to signal "considered".
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.2,
  });

  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}
