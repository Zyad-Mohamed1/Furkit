import { useState } from "react";
import Reveal from "../common/Reveal.jsx";
import JoineryDivider from "../common/JoineryDivider.jsx";
import useMagnetic from "../common/useMagnetic.js";
import ConsultationModal from "../common/ConsultationModal.jsx";
import "./CTA.css";

export default function CTA() {
  const magneticRef = useMagnetic(0.3);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="contact" className="cta">
      <div className="cta__backdrop" aria-hidden="true" />
      <div className="container cta__inner">
        <Reveal>
          <JoineryDivider />
          <span className="eyebrow eyebrow--center">Start Your Project</span>
          <h2 className="cta__title">
            Let's draw your kitchen <em>together</em>.
          </h2>
          <p className="cta__sub">
            A free, no-obligation consultation — in your home or at our
            studio — to talk layout, materials and budget.
          </p>
          <button
            type="button"
            className="btn btn-gold cta__btn"
            ref={magneticRef}
            onClick={() => setModalOpen(true)}
          >
            Book Your Free Consultation
          </button>

          <p className="cta__phone">
            Prefer to talk now?{" "}
            <a
              href="https://wa.me/201131624395?text=Hi%20Furkit%20Kitchens%2C%20I%27d%20like%20to%20book%20a%20free%20consultation."
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp — 011 3162 4395
            </a>
          </p>
        </Reveal>
      </div>

      <ConsultationModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
