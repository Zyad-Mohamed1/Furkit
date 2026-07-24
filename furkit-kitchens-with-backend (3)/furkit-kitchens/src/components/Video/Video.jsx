import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Reveal from "../common/Reveal.jsx";
import useTilt from "../common/useTilt.js";
import "./Video.css";
import craftVideo from "../../videos/craft-video.mp4";
import poster from "../../Images/craft-video-poster.jpg";

export default function Video() {
  const videoRef = useRef(null);
  const frameRef = useTilt(4);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);

  // Play once the frame scrolls into view, pause once it scrolls out —
  // keeps it light on mobile data/battery instead of looping forever
  // off-screen.
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
        } else {
          el.pause();
          setPlaying(false);
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggleSound = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
  };

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play();
      setPlaying(true);
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  return (
    <section id="craft-video" className="section video-sec">
      <div className="container video-sec__grid">
        <div className="video-sec__copy">
          <Reveal>
            <span className="eyebrow">In The Workshop</span>
            <h2 className="section-title">
              Watch the <em>craft</em> come together.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="video-sec__lede">
              A short look at how a Furkit kitchen actually gets built —
              from raw timber to a finished, hand-fitted room.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="video-sec__body">
              No shortcuts, no rushed footage — this is the same bench,
              the same joins, the same team you'd meet if you visited
              the workshop yourself.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="video-sec__visual">
          <div className="video-sec__frame" ref={frameRef}>
            <span className="video-sec__corner video-sec__corner--tl" aria-hidden="true" />
            <span className="video-sec__corner video-sec__corner--tr" aria-hidden="true" />
            <span className="video-sec__corner video-sec__corner--bl" aria-hidden="true" />
            <span className="video-sec__corner video-sec__corner--br" aria-hidden="true" />

            <video
              ref={videoRef}
              className="video-sec__video"
              src={craftVideo}
              poster={poster}
              muted={muted}
              loop
              playsInline
              preload="metadata"
              onClick={togglePlay}
            />

            <motion.button
              type="button"
              className={`video-sec__playstate ${playing ? "is-playing" : ""}`}
              onClick={togglePlay}
              aria-label={playing ? "Pause video" : "Play video"}
              initial={false}
              animate={{ opacity: playing ? 0 : 1 }}
              whileHover={{ opacity: 1 }}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                {playing ? (
                  <path d="M8 5v14M16 5v14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                ) : (
                  <path d="M8 5l11 7-11 7V5z" fill="currentColor" />
                )}
              </svg>
            </motion.button>

            <button
              type="button"
              className="video-sec__mute"
              onClick={toggleSound}
              aria-label={muted ? "Unmute video" : "Mute video"}
            >
              {muted ? (
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 9v6h4l5 4V5L8 9H4z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                  <path d="M17 9l5 6M22 9l-5 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 9v6h4l5 4V5L8 9H4z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                  <path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              )}
            </button>

            <span className="video-sec__caption">Behind The Build</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
