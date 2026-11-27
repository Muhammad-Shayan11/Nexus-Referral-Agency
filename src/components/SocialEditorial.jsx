import { ArrowRight, Instagram, Facebook } from "lucide-react";
import interiorImage from "@/assets/social-interior.jpg";
import siteImage from "@/assets/social-site.jpg";
import { CONTACT_CONFIG } from "@/constants/contact";

export function SocialEditorial() {
  return (
    <section className="social-section">
      <div className="social-copy">
        <p className="eyebrow light">Live from the market · 05</p>
        <h2>
          See what’s
          <br />
          moving now.
        </h2>
        <p>
          New listings, project visits and timely property updates—published
          directly from the field.
        </p>
        <div className="social-action-buttons">
          <a
            className="social-action"
            href={CONTACT_CONFIG.instagramUrl}
            target="_blank"
            rel="noreferrer"
          >
            <Instagram size={16} /> Visit Instagram <ArrowRight size={14} />
          </a>
          <a
            className="social-action social-action-fb"
            href={CONTACT_CONFIG.facebookUrl}
            target="_blank"
            rel="noreferrer"
          >
            <Facebook size={16} /> Follow on Facebook <ArrowRight size={14} />
          </a>
        </div>
      </div>
      <div className="social-images">
        <img
          src={interiorImage}
          width={720}
          height={1200}
          loading="lazy"
          alt="Premium apartment interior overlooking Karachi"
        />
        <img
          src={siteImage}
          width={720}
          height={1200}
          loading="lazy"
          alt="Karachi residential development site visit"
        />
      </div>
    </section>
  );
}
