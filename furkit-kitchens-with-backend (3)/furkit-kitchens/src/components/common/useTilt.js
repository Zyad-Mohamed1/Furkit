import { useEffect, useRef } from "react";

/**
 * useTilt — subtle 3D tilt that follows the cursor across a card,
 * settling back to flat on mouse-leave. Kept gentle (small max degrees)
 * so it reads as premium polish rather than a gimmick.
 */
export default function useTilt(maxDeg = 6) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${(-py * maxDeg).toFixed(2)}deg) rotateY(${(px * maxDeg).toFixed(2)}deg) translateY(-6px)`;
    };

    const handleLeave = () => {
      el.style.transform = "perspective(900px) rotateX(0) rotateY(0) translateY(0)";
    };

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [maxDeg]);

  return ref;
}
