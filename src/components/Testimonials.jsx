import { motion } from "framer-motion";
import { Star, Quote, ShieldCheck } from "lucide-react";

const testimonials = [
  {
    quote:
      "Nexus presented three verified commercial spaces on Main University Road within 48 hours. What usually takes months of dealing with unverified brokers was resolved with total transparency.",
    author: "Tariq Mansoor",
    role: "Retail Group Director",
    location: "Karachi",
    deal: "Commercial Showroom Acquisition",
  },
  {
    quote:
      "Investing from London always felt risky given Karachi’s title deed complexities. Nexus conducted exhaustive legal verification for our Johar luxury apartment before we transferred a single rupee.",
    author: "Dr. Ayesha Siddiqui",
    role: "Consultant Physician",
    location: "London, UK",
    deal: "4-Bed Luxury Apartment",
  },
  {
    quote:
      "Their private advisory approach is fundamentally different from conventional property dealers. You receive filtered, realistic numbers without inflated marketing promises.",
    author: "Haris Zubair",
    role: "Fintech Co-Founder",
    location: "Karachi",
    deal: "Prime Residence & Plot Investment",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="section testimonials-section">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div>
          <p className="eyebrow">Client Perspectives · 07</p>
          <h2>
            Reputations built<br />on discretion.
          </h2>
        </div>
        <p>
          Read direct feedback from families, commercial tenants, and overseas investors who trust Nexus for their most significant real estate transactions.
        </p>
      </motion.div>

      <div className="testimonials-grid">
        {testimonials.map((item, index) => (
          <motion.div
            key={index}
            className="testimonial-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            whileHover={{ y: -6 }}
          >
            <div className="testimonial-header">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} className="star-icon" fill="currentColor" />
                ))}
              </div>
              <Quote size={24} className="quote-icon" />
            </div>

            <p className="testimonial-text">"{item.quote}"</p>

            <div className="testimonial-footer">
              <div>
                <strong>{item.author}</strong>
                <span>{item.role} · {item.location}</span>
              </div>
              <div className="deal-tag">
                <ShieldCheck size={13} /> {item.deal}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
