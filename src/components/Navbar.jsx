import { Menu, X, MessageSquare, Phone, Mail } from "lucide-react";
import cubeImg from "@/assets/nexus-cube.png";
import { CONTACT_CONFIG } from "@/constants/contact";

const WHATSAPP_ENQUIRE = CONTACT_CONFIG.createWhatsAppLink(
  "Hello Nexus Referral Agency, I would like to enquire about Karachi property opportunities."
);

export function Navbar({ menuOpen, setMenuOpen }) {
  return (
    <nav className="site-nav" aria-label="Main navigation">
      <div className="nav-inner">
        <a href="#top" className="brand" aria-label="Nexus home">
          <img src={cubeImg} alt="Nexus Referral Agency Pakistan" />
          <span>
            <strong>NEXUS</strong>
            <small>Referral Agency PK</small>
          </span>
        </a>

        <div className="desktop-nav">
          <a href="#properties">Properties</a>
          <a href="#why-us">Why Us</a>
          <a href="#services">Services</a>
          <a href="#testimonials">Reviews</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </div>

        <a
          className="nav-cta"
          href={WHATSAPP_ENQUIRE}
          target="_blank"
          rel="noreferrer"
          title={`Enquire on WhatsApp (${CONTACT_CONFIG.phoneDisplay})`}
        >
          Enquire <MessageSquare size={14} />
        </a>

        <button
          className="menu-button"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-nav">
          <a href="#properties" onClick={() => setMenuOpen(false)}>
            Properties
          </a>
          <a href="#why-us" onClick={() => setMenuOpen(false)}>
            Why Us
          </a>
          <a href="#services" onClick={() => setMenuOpen(false)}>
            Services
          </a>
          <a href="#testimonials" onClick={() => setMenuOpen(false)}>
            Reviews
          </a>
          <a href="#process" onClick={() => setMenuOpen(false)}>
            Process
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact Us
          </a>

          <div className="mobile-contact-bar">
            <a
              href={WHATSAPP_ENQUIRE}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mobile-nav-wa"
            >
              <MessageSquare size={16} /> WhatsApp: {CONTACT_CONFIG.phoneDisplay}
            </a>
            <a
              href={`tel:${CONTACT_CONFIG.phoneTel}`}
              onClick={() => setMenuOpen(false)}
              className="mobile-nav-call"
            >
              <Phone size={16} /> Call: {CONTACT_CONFIG.phoneDisplay}
            </a>
            <a
              href={`mailto:${CONTACT_CONFIG.email}`}
              onClick={() => setMenuOpen(false)}
              className="mobile-nav-mail"
            >
              <Mail size={16} /> {CONTACT_CONFIG.email}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
