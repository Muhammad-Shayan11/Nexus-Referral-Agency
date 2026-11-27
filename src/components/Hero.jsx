import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, MessageSquare } from "lucide-react";
import heroImage from "@/assets/nexus-hero.jpg";
import { CONTACT_CONFIG } from "@/constants/contact";

const WHATSAPP_URL = CONTACT_CONFIG.createWhatsAppLink(
  "Hello Nexus Referral Agency, I am interested in exploring premium property opportunities in Karachi."
);

export function Hero() {
  return (
    <header id="top" className="hero">
      <img
        src={heroImage}
        width={1920}
        height={1080}
        alt="Karachi skyline and modern residential towers at dusk"
        className="hero-image"
      />
      <div className="hero-wash" />
      <div className="hero-content">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Premium property · Karachi
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          Where vision
          <br />
          meets <em>address.</em>
        </motion.h1>

        <motion.p
          className="hero-copy"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Connecting home buyers, sellers and investors with premium residential and
          commercial opportunities across Karachi.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
        >
          <a className="primary-action" href="#properties">
            Explore properties <ArrowRight />
          </a>
          <a
            className="text-action hero-wa-action"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            title={`Inquire via WhatsApp (${CONTACT_CONFIG.phoneDisplay})`}
          >
            <MessageSquare size={16} /> Inquire via WhatsApp
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#properties"
        className="scroll-cue"
        aria-label="Scroll to properties"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <ArrowDown />
      </motion.a>
    </header>
  );
}
