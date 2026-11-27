import { Facebook, Instagram, Phone, Mail, MapPin } from "lucide-react";
import cubeImg from "@/assets/nexus-cube.png";
import { ContactSection } from "@/components/ContactSection";
import { CONTACT_CONFIG } from "@/constants/contact";

export function Footer() {
  return (
    <footer id="contact" className="footer">
      {/* Contact Us Form Section */}
      <ContactSection />

      <div className="footer-main">
        <div className="footer-brand">
          <a href="#top" className="brand footer-brand-logo" aria-label="Nexus home">
            <img src={cubeImg} alt="Nexus Referral Agency Pakistan" />
            <span>
              <strong>NEXUS</strong>
              <small>Referral Agency PK</small>
            </span>
          </a>
          <p>
            Connecting home buyers, sellers and investors with premium and
            commercial properties in Karachi.
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          <a href="#properties">Properties</a>
          <a href="#why-us">Why Us</a>
          <a href="#services">Services</a>
          <a href="#testimonials">Reviews</a>
          <a href="#process">Our process</a>
        </div>
        <div>
          <h3>Contact</h3>
          <a href={`tel:${CONTACT_CONFIG.phoneTel}`} title="Call us">
            <Phone size={14} /> {CONTACT_CONFIG.phoneDisplay}
          </a>
          <a href={`mailto:${CONTACT_CONFIG.email}`} title="Email us">
            <Mail size={14} /> {CONTACT_CONFIG.email}
          </a>
          <a
            href={CONTACT_CONFIG.createWhatsAppLink(
              "Hello Nexus Referral Agency, I would like to inquire about Karachi properties."
            )}
            target="_blank"
            rel="noreferrer"
          >
            Direct WhatsApp Chat
          </a>
          <span className="footer-address">
            <MapPin size={14} /> Karachi, Pakistan
          </span>
        </div>
        <div>
          <h3>Social</h3>
          <a
            href={CONTACT_CONFIG.facebookUrl}
            target="_blank"
            rel="noreferrer"
            title="Nexus Facebook Page"
          >
            <Facebook size={16} /> Facebook
          </a>
          <a
            href={CONTACT_CONFIG.instagramUrl}
            target="_blank"
            rel="noreferrer"
            title="Nexus Instagram Profile"
          >
            <Instagram size={16} /> Instagram
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Nexus Referral Agency Pakistan</span>
        <span>Karachi, Pakistan</span>
      </div>
    </footer>
  );
}
