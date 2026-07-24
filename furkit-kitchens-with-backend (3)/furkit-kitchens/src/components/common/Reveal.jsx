import { motion } from "framer-motion";

/**
 * Reveal — wraps children in a consistent fade/rise scroll animation.
 * Keeps every section's entrance motion identical in feel, so the page
 * reads as one considered choreography rather than scattered effects.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 28,
  duration = 0.8,
  className = "",
  as = "div",
  once = true,
  ...rest
}) {
  const MotionTag = motion[as] ?? motion.div;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
