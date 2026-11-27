import { Building2, MapPin, ShieldCheck } from "lucide-react";

export function Confidence() {
  return (
    <section className="confidence">
      <div>
        <ShieldCheck />
        <span>Guided search</span>
        <p>Focused referrals shaped around your brief and budget.</p>
      </div>
      <div>
        <Building2 />
        <span>Residential + commercial</span>
        <p>A single partner for homes, apartments and shops.</p>
      </div>
      <div>
        <MapPin />
        <span>Karachi focused</span>
        <p>Local market context where each decision matters.</p>
      </div>
    </section>
  );
}
