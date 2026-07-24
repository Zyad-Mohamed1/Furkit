import Reveal from "../common/Reveal.jsx";
import useTilt from "../common/useTilt.js";
import "./Services.css";

const SERVICES = [
  {
    title: "Custom Kitchens",
    desc: "Fully bespoke layouts designed around how you actually cook, store and gather — built to your walls, not a catalogue size.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none">
        <rect x="6" y="10" width="28" height="22" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
        <path d="M6 18h28" stroke="currentColor" strokeWidth="1.4" />
        <path d="M20 18v14" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="15" cy="24" r="1.4" fill="currentColor" />
        <circle cx="27" cy="24" r="1.4" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Modern Designs",
    desc: "Clean-lined, handleless and minimal — or warm and textural. A design language drawn specifically for your space.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none">
        <path d="M6 30 L20 8 L34 30 Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M13 30 L20 18 L27 30" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Installation",
    desc: "Fitted by the same craftsmen who built it — precise, protected and finished with a final quality walkthrough.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none">
        <path d="M11 29 L27 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M23 9 L31 17 L27 21 L19 13 Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M9 31 L13 27 L11 25 L7 29 Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Consultation",
    desc: "An in-home or studio session to walk through materials, layout options and budget before a single drawing begins.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="14" stroke="currentColor" strokeWidth="1.4" />
        <path d="M20 13v7l5 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="section services">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">What We Do</span>
          <h2 className="section-title">
            Four disciplines, <em>one</em> workshop.
          </h2>
          <p className="section-sub">
            From first sketch to final fit, every stage stays under one roof
            — so nothing is lost in translation between design and build.
          </p>
        </Reveal>

        <div className="services__grid">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1} className="service-card-slot">
              <ServiceCard service={s} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }) {
  const tiltRef = useTilt(7);
  return (
    <div className="service-card" ref={tiltRef}>
      <div className="service-card__icon">{service.icon}</div>
      <h3 className="service-card__title">{service.title}</h3>
      <p className="service-card__desc">{service.desc}</p>
      <span className="service-card__index">0{index + 1}</span>
    </div>
  );
}
