import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./ConsultationModal.css";

/**
 * ConsultationModal — collects a free-consultation request.
 *
 * NOTE (backend): this currently only validates and shows a success
 * state on the client. Wire the real submission up later by replacing
 * the body of `handleSubmit`'s try block with a call to your API
 * (e.g. `await fetch("/api/consultations", { method: "POST", body: ... })`),
 * or a service like Formspree / EmailJS / a Google Sheet webhook.
 */
export default function ConsultationModal({ open, onClose }) {
  const [status, setStatus] = useState("idle"); // idle | submitting | success
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Reset the form a moment after it's closed, so it doesn't flash
  // back to "idle" while the close animation is still playing.
  useEffect(() => {
    if (open) return;
    const t = setTimeout(() => {
      setStatus("idle");
      setForm({ name: "", phone: "", email: "", message: "" });
      setError("");
    }, 400);
    return () => clearTimeout(t);
  }, [open]);

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setError("Please add your name and phone number so we can reach you.");
      return;
    }
    setError("");
    setStatus("submitting");

    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setStatus("idle");
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="consult-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Book a free consultation"
        >
          <motion.div
            className="consult-modal__panel"
            initial={{ scale: 0.94, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="consult-modal__close" onClick={onClose} aria-label="Close">
              ✕
            </button>

            {status === "success" ? (
              <motion.div
                className="consult-modal__success"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="consult-modal__check" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M5 12.5l4.5 4.5L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3>Thank you, {form.name.split(" ")[0]}.</h3>
                <p>
                  Your request has been received. Our team will call you at{" "}
                  <strong>{form.phone}</strong> shortly to arrange your free
                  consultation.
                </p>
                <button className="btn btn-ghost" onClick={onClose}>
                  Close
                </button>
              </motion.div>
            ) : (
              <>
                <span className="eyebrow">Free Consultation</span>
                <h3 className="consult-modal__title">Tell us about your kitchen</h3>
                <p className="consult-modal__sub">
                  Share a few details and we'll get back to you to book a
                  time — in your home or at our studio.
                </p>

                <form className="consult-form" onSubmit={handleSubmit}>
                  <label className="consult-form__field">
                    <span>Full name *</span>
                    <input
                      type="text"
                      value={form.name}
                      onChange={update("name")}
                      placeholder="Your name"
                      autoComplete="name"
                    />
                  </label>

                  <label className="consult-form__field">
                    <span>Phone number *</span>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={update("phone")}
                      placeholder="01xxxxxxxxx"
                      autoComplete="tel"
                    />
                  </label>

                  <label className="consult-form__field">
                    <span>Email (optional)</span>
                    <input
                      type="email"
                      value={form.email}
                      onChange={update("email")}
                      placeholder="you@example.com"
                      autoComplete="email"
                    />
                  </label>

                  <label className="consult-form__field">
                    <span>Tell us about your project (optional)</span>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={update("message")}
                      placeholder="Kitchen size, style, timeline…"
                    />
                  </label>

                  {error && <p className="consult-form__error">{error}</p>}

                  <button
                    type="submit"
                    className="btn btn-gold consult-form__submit"
                    disabled={status === "submitting"}
                  >
                    {status === "submitting" ? "Sending…" : "Request Consultation"}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
