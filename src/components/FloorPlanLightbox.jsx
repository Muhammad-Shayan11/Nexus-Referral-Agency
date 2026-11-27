import { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { CONTACT_CONFIG } from "@/constants/contact";

function WhatsAppIcon({ size = 16, className = "" }) {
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

export function FloorPlanLightbox({
  isOpen,
  onClose,
  slides = [],
  mode = "floorplan",
  currentIndex = 0,
  setCurrentIndex,
  propertyName = "Luxury Apartments",
}) {
  const currentSlide = slides[currentIndex] || slides[0];

  useEffect(() => {
    if (!isOpen) return;

    if (window.lenis) {
      window.lenis.stop();
    }
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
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
  }, [isOpen, currentIndex, slides.length]);

  if (typeof document === "undefined") return null;

  const handlePrev = (e) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : slides.length - 1));
  };

  const handleNext = (e) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev < slides.length - 1 ? prev + 1 : 0));
  };

  const handleWhatsAppBooking = (e) => {
    e?.stopPropagation();
    if (!currentSlide) return;
    const msg =
      mode === "photos"
        ? `Hello Nexus Referral Agency, I am viewing the photo *${currentSlide.title || currentSlide.type}* for *${propertyName}*. Please share more building pictures and schedule a site visit.`
        : `Hello Nexus Referral Agency, I am viewing the Floor Plan for *${currentSlide.type}* (${currentSlide.title} - ${currentSlide.area}) at *${propertyName}*. Please share the full payment breakdown and booking process.`;
    const waUrl = CONTACT_CONFIG.createWhatsAppLink(msg);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && currentSlide && (
        <motion.div
          className="lightbox-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          data-lenis-prevent
        >
          {/* Top Controls */}
          <div className="lightbox-top-bar" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-brand-pill">
              <span className="lightbox-dot" />
              <span className="lightbox-property-tag">{propertyName}</span>
              <span className="lightbox-divider">·</span>
              <span className="lightbox-unit-tag">{currentSlide.type}</span>
            </div>

            <button
              type="button"
              className="lightbox-close-btn"
              onClick={onClose}
              aria-label="Close viewer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Central Stage */}
          <div
            className="lightbox-stage"
            onClick={(e) => e.stopPropagation()}
          >
            {slides.length > 1 && (
              <button
                type="button"
                className="lightbox-nav-btn prev"
                onClick={handlePrev}
                aria-label="Previous floor plan"
              >
                <ChevronLeft size={24} />
              </button>
            )}

            <div className="lightbox-image-wrapper">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  className="lightbox-slide-content"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                >
                  <img
                    src={currentSlide.image}
                    alt={`${currentSlide.type} Floor Plan`}
                    className="lightbox-main-img"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {slides.length > 1 && (
              <button
                type="button"
                className="lightbox-nav-btn next"
                onClick={handleNext}
                aria-label="Next floor plan"
              >
                <ChevronRight size={24} />
              </button>
            )}
          </div>

          {/* Bottom Bar: Counter 1 / 3 */}
          <div className="lightbox-bottom-bar" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-counter">
              <span>{currentIndex + 1}</span>
              <span className="counter-sep">/</span>
              <span>{slides.length}</span>
            </div>

            {slides.length > 1 && (
              <div className="lightbox-thumbs">
                {slides.map((s, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`lightbox-thumb-btn ${idx === currentIndex ? "active" : ""}`}
                    onClick={() => setCurrentIndex(idx)}
                  >
                    <span className="thumb-label">{s.type}</span>
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              className="lightbox-wa-cta"
              onClick={handleWhatsAppBooking}
            >
              <WhatsAppIcon size={15} />
              <span>
                {mode === "photos"
                  ? `Inquire on WhatsApp`
                  : `Book ${currentSlide.type} on WhatsApp`}
              </span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
