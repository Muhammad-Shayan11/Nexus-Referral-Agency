import { ArrowRight } from "lucide-react";

export function Services() {
  return (
    <section id="services" className="section services-section">
      <div className="service-intro">
        <p className="eyebrow">What we do · 02</p>
        <h2>
          Property decisions,<br />made considered.
        </h2>
        <p>Nexus brings clarity to a crowded market with a concise, relationship-led approach.</p>
      </div>
      <div className="service-list">
        {[
          ["01", "Property referral", "Shortlisted residential opportunities aligned to your priorities."],
          ["02", "Commercial sourcing", "Prominent shop and business spaces across key Karachi corridors."],
          ["03", "Seller connection", "Qualified introductions designed to move conversations forward."],
        ].map(([n, t, d]) => (
          <div className="service-row" key={n}>
            <span>{n}</span>
            <h3>{t}</h3>
            <p>{d}</p>
            <ArrowRight />
          </div>
        ))}
      </div>
    </section>
  );
}
