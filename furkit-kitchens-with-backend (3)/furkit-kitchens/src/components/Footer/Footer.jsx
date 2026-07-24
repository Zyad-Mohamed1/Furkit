import logo from "../../Images/Logo.jpeg";
import "./Footer.css";

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/furkit_kitchen" },
  { label: "Facebook", href: "https://www.facebook.com/share/1D9pF8VJaF/" },
];

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Testimonials", href: "#testimonials" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <a href="#top" className="navbar__logo footer__logo">
            <img src={logo} alt="Furkit Kitchens Logo" className="navbar__logo-img" />
            <span className="navbar__logo-text">
              Furkit <em>Kitchens</em>
            </span>
          </a>
          <p className="footer__tagline">
            Bespoke kitchens, designed and hand-built to order.
          </p>
        </div>

        <nav className="footer__col" aria-label="Footer navigation">
          <h4>Explore</h4>
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h4>Contact</h4>
          <ul>
            <li>
              <a
                href="https://wa.me/201131624395?text=Hi%20Furkit%20Kitchens%2C%20I%27d%20like%20to%20know%20more."
                target="_blank"
                rel="noopener noreferrer"
              >
                011 3162 4395 (WhatsApp)
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/furkit_kitchen" target="_blank" rel="noopener noreferrer">
                @furkit_kitchen
              </a>
            </li>
            <li>
              <a href="https://www.facebook.com/share/1D9pF8VJaF/" target="_blank" rel="noopener noreferrer">
                Message us on Facebook
              </a>
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Follow</h4>
          <ul>
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© {year} Furkit Kitchens. All rights reserved.</span>
          <span className="footer__crafted">Crafted with precision, joined with care.</span>
        </div>
      </div>
    </footer>
  );
}
