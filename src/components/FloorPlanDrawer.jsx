import { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Eye } from "lucide-react";
import { CONTACT_CONFIG } from "@/constants/contact";

function WhatsAppIcon({ size = 15, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.978-.276-.1-.477-.15-.678.15-.201.301-.778.978-.954 1.179-.176.2-.351.226-.652.075-.301-.15-1.272-.469-2.423-1.496-.896-.799-1.501-1.786-1.677-2.087-.176-.301-.019-.464.132-.614.136-.135.301-.351.452-.527.15-.176.201-.301.301-.502.101-.201.05-.377-.025-.527-.075-.15-.678-1.634-.929-2.237-.244-.588-.493-.508-.678-.517-.176-.009-.377-.009-.578-.009s-.527.075-.803.377c-.276.301-1.054 1.029-1.054 2.509s1.079 2.91 1.23 3.111c.15.201 2.123 3.242 5.143 4.548.718.31 1.279.496 1.716.635.722.23 1.378.197 1.898.12.579-.087 1.78-.727 2.031-1.43.251-.703.251-1.305.176-1.43-.076-.126-.277-.201-.578-.351zM12.04 2C6.51 2 2.024 6.486 2.024 12.016c0 1.984.582 3.84 1.589 5.414L2 22l4.735-1.554a9.96 9.96 0 0 0 5.305 1.516c5.53 0 10.016-4.486 10.016-10.016C22.056 6.486 17.57 2 12.04 2zm0 18.283c-1.636 0-3.155-.47-4.444-1.282l-.319-.202-3.307 1.085 1.096-3.226-.208-.33a8.17 8.17 0 0 1-1.258-4.312c0-4.542 3.695-8.237 8.24-8.237 4.545 0 8.24 3.695 8.24 8.237 0 4.542-3.695 8.229-8.24 8.229z" />
    </svg>
  );
}

export function FloorPlanDrawer({
  isOpen,
  onClose,
  property,
  onOpenLightbox,
}) {
  useEffect(() => {
    if (!isOpen) return;

    if (window.lenis) {
      window.lenis.stop();
    }
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      if (window.lenis) {
        window.lenis.start();
      }
    };
  }, [isOpen, onClose]);

  if (typeof document === "undefined") return null;

  const handleInquireProperty = () => {
    if (!property) return;
    const message = `Hello Nexus Referral Agency, I would like to inquire about availability and pricing for *${property.name}* in ${property.location} (${property.badge}). Please send details.`;
    const waUrl = CONTACT_CONFIG.createWhatsAppLink(message);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && property && (
        <div
          className="fp-modal-backdrop"
          onClick={onClose}
          data-lenis-prevent
        >
          <motion.div
            className="fp-modal-card"
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
          >
            {/* Top Header: Green tag + close button, serif title */}
            <div className="fp-modal-header">
              <div className="fp-modal-header-meta">
                <span className="fp-status-tag">
                  {property.drawerBadge || "READY TO MOVE"}
                </span>
                <h3 className="fp-modal-title">{property.name}</h3>
                <p className="fp-modal-subtitle">
                  {property.drawerSubtitle || `${property.location} · Possession in 6 Months`}
                </p>
              </div>

              <button
                type="button"
                className="fp-close-btn"
                onClick={onClose}
                aria-label="Close modal"
              >
                <X size={16} />
              </button>
            </div>

            {/* Units list container */}
            <div className="fp-units-container" data-lenis-prevent>
              {property.units &&
                property.units.map((unit, idx) => {
                  const targetSlideIndex = unit.slideIndex !== undefined ? unit.slideIndex : idx;

                  if (unit.isCommercial) {
                    return (
                      <div key={idx} className="fp-unit-box fp-commercial-box">
                        <div className="fp-unit-row-top">
                          <span className="fp-unit-name">{unit.name}</span>
                          <span className="fp-unit-specs">{unit.area}</span>
                        </div>
                        <div className="fp-commercial-desc-row">
                          <span className="fp-suitable-label">Suitable for</span>
                          <span className="fp-suitable-value">
                            {unit.suitableFor || "Bank / Showroom / Mart"}
                          </span>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div key={idx} className="fp-unit-box">
                      <div className="fp-unit-row-top">
                        <span className="fp-unit-name">{unit.name}</span>
                        <span className="fp-unit-specs">
                          {unit.rooms ? `${unit.rooms} · ` : ""}
                          {unit.area}
                        </span>
                      </div>

                      <div className="fp-unit-body">
                        <button
                          type="button"
                          className="fp-thumbnail-btn"
                          onClick={() => onOpenLightbox(targetSlideIndex)}
                          aria-label={`View plan for ${unit.name}`}
                        >
                          <img
                            src={unit.thumbnail}
                            alt={`${unit.name} Plan Thumbnail`}
                            className="fp-thumb-img"
                          />
                          <div className="fp-thumb-badge">
                            <Eye size={10} />
                            <span>View Plan</span>
                          </div>
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>

            {/* Bottom Amenities */}
            <div className="fp-amenities-row">
              {(property.drawerAmenities || ["Parking", "Gym", "High-Speed Lifts"]).map(
                (amenity, aIdx) => (
                  <span key={aIdx} className="fp-amenity-pill">
                    {amenity}
                  </span>
                )
              )}
            </div>

            {/* WhatsApp Action Footer */}
            <div className="fp-modal-cta-row">
              <button
                type="button"
                className="fp-whatsapp-cta-btn"
                onClick={handleInquireProperty}
              >
                <WhatsAppIcon size={16} />
                <span>Confirm Availability on WhatsApp</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
