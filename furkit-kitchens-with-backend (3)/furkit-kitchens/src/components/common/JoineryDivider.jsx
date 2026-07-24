import { useEffect, useRef, useState } from "react";

/**
 * JoineryDivider — the page's signature visual: a thin gold line that
 * traces a dovetail-joint silhouette, echoing how the cabinets
 * themselves are joined. Used between sections instead of a plain rule.
 */
export default function JoineryDivider({ flip = false }) {
  const ref = useRef(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      className="joinery-divider"
      viewBox="0 0 1200 46"
      preserveAspectRatio="none"
      style={{ transform: flip ? "scaleX(-1)" : "none" }}
      aria-hidden="true"
    >
      <path
        className={`joinery-line ${drawn ? "is-drawn" : ""}`}
        d="M0 23 H480 L520 4 L560 42 L600 23 L640 4 L680 42 L720 23 H1200"
      />
    </svg>
  );
}
