import { motion } from "framer-motion";
import Reveal from "../common/Reveal.jsx";
import Counter from "../common/Counter.jsx";
import "./WhyChooseUs.css";

const FEATURES = [
  {
    title: "Premium Quality",
    desc: "Solid timber carcasses and hand-fitted joinery — no MDF shortcuts, no laminate substitutes.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Expert Designers",
    desc: "In-house designers who've spent years drawing kitchens that work as hard as they look.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="6" r="1.6" stroke="currentColor" strokeWidth="1.3" />
        <path d="M12 7.6L6 19h3.2M12 7.6L18 19h-3.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9.5 15h5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Fast Delivery",
    desc: "A clear, honest build schedule agreed before work begins — no vague timelines, no surprises.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Customer Satisfaction",
    desc: "A dedicated project lead from first sketch to final walkthrough, on every single commission.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="9" r="5" stroke="currentColor" strokeWidth="1.3" />
        <path d="M9 13.5L7 21l5-3 5 3-2-7.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 6.5l.9 1.8 2 .3-1.45 1.4.35 2-1.8-1-1.8 1 .35-2-1.45-1.4 2-.3.9-1.8z" fill="currentColor" />
      </svg>
    ),
  },
];

// Placeholder stats — replace `to` with the real figure to activate the
// animated counter (set to null to keep showing the "…" placeholder).
const STATS = [
  { to: null, suffix: "", label: "Kitchens Delivered" },
  { to: null, suffix: "", label: "Years in Craft" },
  { to: null, suffix: "%", label: "Client Satisfaction" },
  { to: null, suffix: "", label: "Average Build Time" },
];

// A single row — plain CSS handles the hover polish (icon pop, accent
// line, background wash), so there's no per-item JS transform to fight
// with the scroll-in animation. Entrance is a simple, reliable fade/rise
// via Reveal — same trick used everywhere else on the page.
function WhyRow({ feature, index }) {
  return (
    <Reveal delay={index * 0.08} y={24} className="why-row">
      <span className="why-row__num">0{index + 1}</span>

      <span className="why-row__icon">
        <motion.span
          className="why-row__icon-inner"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3.4 + index * 0.4, repeat: Infinity, ease: "easeInOut" }}
        >
          {feature.icon}
        </motion.span>
      </span>

      <span className="why-row__body">
        <h3>{feature.title}</h3>
        <p>{feature.desc}</p>
      </span>

      <span className="why-row__arrow" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </Reveal>
  );
}

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section section--light why-us">
      <div className="container">
        <Reveal className="section-head section-head--center">
          <span className="eyebrow">Why Choose Furkit</span>
          <h2 className="section-title">
            Built for people who <em>notice</em> the details.
          </h2>
        </Reveal>

        <div className="why-us__list">
          {FEATURES.map((f, i) => (
            <WhyRow key={f.title} feature={f} index={i} />
          ))}
        </div>

        <Reveal className="why-us__stats" delay={0.15}>
          {STATS.map((s) => (
            <div className="why-us__stat" key={s.label}>
              <strong>
                {s.to === null ? "…" : <Counter to={s.to} suffix={s.suffix} />}
              </strong>
              <span>{s.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
