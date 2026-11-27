import { ArrowRight, CheckCircle2 } from "lucide-react";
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

const advisoryPillars = [
  {
    step: "01",
    title: "Direct Builder Allotment",
    desc: "We coordinate directly with authenticated project builders and authorized sales offices. No secondary agent markups, no distorted pricing, and zero middleman friction.",
  },
  {
    step: "02",
    title: "Physical Site Verification",
    desc: "We physically visit and evaluate every project site — checking grey-structure progress, floor plans, and construction quality before presenting any unit to our clients.",
  },
  {
    step: "03",
    title: "Document & Lease Review",
    desc: "Clear oversight on SBCA approvals, layout plans, and legal title documentation so you make decisions with verified clarity from token to registry.",
  },
  {
    step: "04",
    title: "Installment & Discount Planning",
    desc: "Personalized breakdown of 36-month payment schedules, possession timelines, and authentic cash discounts to ensure seamless budgeting.",
  },
];

export function WhyUs() {
  const handleConsultWhatsApp = () => {
    const msg =
      "Hello Nexus Referral Agency, I would like to schedule a property visit and consult on available apartment options in Karachi.";
    const waUrl = CONTACT_CONFIG.createWhatsAppLink(msg);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="why-us" className="section human-advisory-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Our Agency Standard · 03</p>
          <h2>
            Clarity in
            <br />
            every step.
          </h2>
        </div>
        <p>
          Nexus works as your direct referral partner across Gulistan-e-Jauhar and
          prime Karachi corridors — focusing on vetted builder projects, transparent
          documentation, and authentic on-ground verification.
        </p>
      </div>

      <div className="advisory-list">
        {advisoryPillars.map((item, idx) => (
          <div key={idx} className="advisory-row">
            <span className="advisory-step">{item.step}</span>
            <div className="advisory-content">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
            <div className="advisory-action-tag">
              <CheckCircle2 size={15} />
              <span>Verified Practice</span>
            </div>
          </div>
        ))}
      </div>

      <div className="advisory-cta-bar">
        <div className="advisory-cta-left">
          <strong>Looking for a specific layout or installment plan?</strong>
          <span>
            Speak directly with our advisory desk on WhatsApp ({CONTACT_CONFIG.phoneDisplay}) for verified inventory.
          </span>
        </div>
        <button
          type="button"
          className="advisory-wa-btn"
          onClick={handleConsultWhatsApp}
        >
          <WhatsAppIcon size={16} />
          <span>Chat on WhatsApp</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </section>
  );
}
