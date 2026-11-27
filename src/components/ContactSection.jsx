import { useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  CheckCircle2,
  Phone,
  MapPin,
  Clock,
  MessageSquare,
  ArrowRight,
  Mail,
  Facebook,
  Instagram,
  Loader2,
} from "lucide-react";
import { CONTACT_CONFIG } from "@/constants/contact";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    propertyType: "Luxury Apartments",
    area: "Gulistan-e-Johar",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const formatWhatsAppMessage = (data) => {
    return (
      `*New Property Inquiry - Nexus Referral Agency Pakistan*\n\n` +
      `*Name:* ${data.name || "Interested Client"}\n` +
      `*Phone:* ${data.phone || "Not specified"}\n` +
      (data.email ? `*Email:* ${data.email}\n` : "") +
      `*Interest:* ${data.propertyType}\n` +
      `*Preferred Location:* ${data.area}\n` +
      `*Message:* ${
        data.message ||
        "Please share currently available properties and schedule a consultation."
      }`
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;

    setIsSubmitting(true);

    // Asynchronously send to FormSubmit so lead is delivered directly to email inbox
    try {
      await fetch("https://formsubmit.co/ajax/nexusreferralagency@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `New Property Lead: ${formData.name} (${formData.propertyType})`,
          _captcha: "false",
          _template: "table",
          "Client Name": formData.name,
          "Phone / WhatsApp": formData.phone,
          "Email Address": formData.email || "Not provided",
          "Property Requirement": formData.propertyType,
          "Preferred Area": formData.area,
          "Specific Brief / Notes":
            formData.message || "Please share available property listings.",
        }),
      });
    } catch (err) {
      // Fallback silently if offline; WhatsApp and mailto remain 100% functional
      console.log("Inquiry logged locally:", err);
    }

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Automatically open WhatsApp with structured message
    const msg = formatWhatsAppMessage(formData);
    const waUrl = CONTACT_CONFIG.createWhatsAppLink(msg);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const handleWhatsAppDirect = () => {
    const msg = formatWhatsAppMessage(formData);
    const waUrl = CONTACT_CONFIG.createWhatsAppLink(msg);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const handleEmailDirect = () => {
    const subject = `Property Inquiry: ${formData.propertyType} - ${
      formData.name || "Client"
    }`;
    const body =
      `New Property Inquiry - Nexus Referral Agency Pakistan\n\n` +
      `Name: ${formData.name || "Client"}\n` +
      `Phone/WhatsApp: ${formData.phone}\n` +
      `Email: ${formData.email || "Not specified"}\n` +
      `Requirement: ${formData.propertyType}\n` +
      `Preferred Area: ${formData.area}\n\n` +
      `Message / Budget Notes:\n${
        formData.message || "Please share available property listings and details."
      }\n`;
    const mailUrl = CONTACT_CONFIG.createMailtoLink(subject, body);
    window.location.href = mailUrl;
  };

  return (
    <div className="contact-form-wrapper" id="contact">
      <div className="contact-grid">
        {/* Left Side: Editorial Context & Direct Channels */}
        <div className="contact-info-col">
          <p className="eyebrow light">Contact Us · Advisory Desk</p>
          <h2>
            Your next address
            <br />
            starts with a<br />
            <em>conversation.</em>
          </h2>
          <p className="contact-desc">
            Whether you are searching for an exclusive Karachi residence, sourcing
            high-yield retail spaces, or seeking discreet buyers for a prime asset,
            connect with our senior advisory team.
          </p>

          <div className="contact-quick-cards">
            <a
              href={`tel:${CONTACT_CONFIG.phoneTel}`}
              className="quick-card quick-card-link"
              title="Call Nexus Referral Agency"
            >
              <div className="quick-card-icon">
                <Phone size={18} />
              </div>
              <div>
                <span>Direct Call & WhatsApp</span>
                <strong>{CONTACT_CONFIG.phoneDisplay}</strong>
              </div>
            </a>

            <a
              href={`mailto:${CONTACT_CONFIG.email}`}
              className="quick-card quick-card-link"
              title="Email Nexus Referral Agency"
            >
              <div className="quick-card-icon">
                <Mail size={18} />
              </div>
              <div>
                <span>Official Email</span>
                <strong>{CONTACT_CONFIG.email}</strong>
              </div>
            </a>

            <div className="quick-card">
              <div className="quick-card-icon">
                <MapPin size={18} />
              </div>
              <div>
                <span>Head Office</span>
                <strong>{CONTACT_CONFIG.locationDisplay}</strong>
              </div>
            </div>

            <div className="quick-card">
              <div className="quick-card-icon">
                <Clock size={18} />
              </div>
              <div>
                <span>Advisory Hours</span>
                <strong>{CONTACT_CONFIG.advisoryHours}</strong>
              </div>
            </div>
          </div>

          <div className="contact-social-block">
            <span className="contact-social-label">Follow & Connect</span>
            <div className="contact-social-links">
              <a
                href={CONTACT_CONFIG.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="social-tag-btn facebook-btn"
                aria-label="Nexus Facebook Page"
              >
                <Facebook size={16} /> Facebook
              </a>
              <a
                href={CONTACT_CONFIG.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="social-tag-btn instagram-btn"
                aria-label="Nexus Instagram Profile"
              >
                <Instagram size={16} /> Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: The Contact Form */}
        <div className="contact-form-col">
          {isSubmitted ? (
            <motion.div
              className="form-success-box"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <CheckCircle2 size={48} className="success-icon" />
              <h3>Inquiry Dispatched</h3>
              <p>
                Thank you, <strong>{formData.name}</strong>. Your inquiry has been
                dispatched. A dedicated Nexus portfolio advisor will contact you at{" "}
                <strong>{formData.phone}</strong> shortly.
              </p>

              <div className="inquiry-summary-card">
                <div>
                  <span>Contact:</span> {formData.phone}
                </div>
                {formData.email && (
                  <div>
                    <span>Email:</span> {formData.email}
                  </div>
                )}
                <div>
                  <span>Requirement:</span> {formData.propertyType}
                </div>
                <div>
                  <span>Area:</span> {formData.area}
                </div>
              </div>

              <div className="success-cta-group">
                <button
                  type="button"
                  className="btn-whatsapp-direct"
                  onClick={handleWhatsAppDirect}
                >
                  <MessageSquare size={16} /> Open Immediate WhatsApp Chat{" "}
                  <ArrowRight size={16} />
                </button>

                <button
                  type="button"
                  className="btn-email-direct"
                  onClick={handleEmailDirect}
                >
                  <Mail size={16} /> Send Copy via Email
                </button>
              </div>

              <button
                type="button"
                className="btn-reset-form"
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({
                    name: "",
                    phone: "",
                    email: "",
                    propertyType: "Luxury Apartments",
                    area: "Gulistan-e-Johar",
                    message: "",
                  });
                }}
              >
                Submit another inquiry
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="luxury-contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="client-name">Your Full Name *</label>
                  <input
                    id="client-name"
                    type="text"
                    required
                    placeholder="e.g. Tariq Mansoor"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="client-phone">Phone / WhatsApp Number *</label>
                  <input
                    id="client-phone"
                    type="tel"
                    required
                    placeholder="+92 337 2207702"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="client-email">Email Address (Optional)</label>
                <input
                  id="client-email"
                  type="email"
                  placeholder="nexusreferralagency@gmail.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="property-type">Property Requirement</label>
                  <select
                    id="property-type"
                    value={formData.propertyType}
                    onChange={(e) =>
                      setFormData({ ...formData, propertyType: e.target.value })
                    }
                  >
                    <option value="Luxury Apartments">
                      Luxury Apartments (4 & 5 Rooms)
                    </option>
                    <option value="Commercial Shops">
                      Commercial Shops & Retail
                    </option>
                    <option value="Corporate Office">
                      Corporate Office Space
                    </option>
                    <option value="Residential Plot / House">
                      Residential Plot or House
                    </option>
                    <option value="Selling Property">
                      I Want to List / Sell a Property
                    </option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="property-area">Preferred Area</label>
                  <select
                    id="property-area"
                    value={formData.area}
                    onChange={(e) =>
                      setFormData({ ...formData, area: e.target.value })
                    }
                  >
                    <option value="Gulistan-e-Johar">Gulistan-e-Johar</option>
                    <option value="Main University Road">
                      Main University Road
                    </option>
                    <option value="Clifton & Seafront">Clifton & Seafront</option>
                    <option value="DHA Karachi">DHA Karachi</option>
                    <option value="Other Karachi Location">
                      Other Karachi Corridor
                    </option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="client-message">Specific Brief / Budget Notes</label>
                <textarea
                  id="client-message"
                  rows={3}
                  placeholder="Share details like timeline, target budget (e.g. PKR 1.5 - 2 Cr), or specific requirements..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                />
              </div>

              <div className="form-actions-bar">
                <button
                  type="submit"
                  className="btn-submit-inquiry"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={15} className="animate-spin" /> Dispatching...
                    </>
                  ) : (
                    <>
                      Submit Inquiry <Send size={15} />
                    </>
                  )}
                </button>
                <button
                  type="button"
                  className="btn-whatsapp-inline"
                  onClick={handleWhatsAppDirect}
                >
                  <MessageSquare size={15} /> WhatsApp Instant
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
