import "./FloatingWhatsApp.css";

const WHATSAPP_NUMBER = "201131624395";
const PHONE_NUMBER = "+201131624395";

/**
 * FloatingActions — a persistent contact cluster, visible on every
 * section as the user scrolls. WhatsApp opens a chat with the studio's
 * real number and a pre-filled greeting; the call button dials it directly.
 */
export default function FloatingWhatsApp() {
  return (
    <div className="floating-actions">
      <a
        href={`tel:${PHONE_NUMBER}`}
        className="floating-call"
        aria-label="Call Furkit Kitchens"
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M7.1 3.5H4.6c-.6 0-1.1.5-1.1 1.1 0 8.6 7 15.6 15.6 15.6.6 0 1.1-.5 1.1-1.1v-2.5c0-.5-.35-.94-.85-1.06l-3.34-.84a1.1 1.1 0 0 0-1.1.3l-1.32 1.4a13.35 13.35 0 0 1-5.98-5.98l1.4-1.32c.3-.29.42-.72.3-1.1L8.16 4.35A1.1 1.1 0 0 0 7.1 3.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      </a>

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Furkit%20Kitchens%2C%20I%27d%20like%20to%20know%20more.`}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp"
        aria-label="Chat with Furkit Kitchens on WhatsApp"
      >
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 4C9.4 4 4 9.4 4 16c0 2.1.55 4.15 1.6 5.96L4 28l6.2-1.63A11.94 11.94 0 0 0 16 28c6.6 0 12-5.4 12-12S22.6 4 16 4Z"
            fill="#25D366"
          />
          <path
            d="M22.1 18.9c-.34-.17-1.98-.98-2.29-1.09-.31-.11-.53-.17-.75.17-.22.34-.86 1.09-1.06 1.31-.19.22-.39.25-.73.08-.34-.17-1.42-.52-2.71-1.67-1-.9-1.68-2-1.87-2.34-.2-.34-.02-.52.15-.69.15-.15.34-.39.51-.59.17-.19.22-.34.34-.56.11-.22.06-.42-.03-.59-.08-.17-.75-1.8-1.03-2.47-.27-.65-.55-.56-.75-.57-.19-.01-.42-.01-.64-.01-.22 0-.59.08-.9.42-.31.34-1.18 1.15-1.18 2.81 0 1.66 1.21 3.26 1.38 3.48.17.22 2.38 3.63 5.76 5.09.8.35 1.43.55 1.92.7.81.26 1.54.22 2.12.13.65-.1 1.98-.81 2.26-1.59.28-.78.28-1.45.19-1.59-.08-.14-.31-.22-.65-.39Z"
            fill="#fff"
          />
        </svg>
      </a>
    </div>
  );
}
