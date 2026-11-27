export function Process() {
  return (
    <section id="process" className="section process-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">The Nexus method · 04</p>
          <h2>
            Simple by<br />design.
          </h2>
        </div>
        <p>A considered path from your first brief to a confident next step.</p>
      </div>
      <div className="process-grid">
        {[
          ["01", "Share your brief", "Tell us what, where and how you want to invest."],
          ["02", "Review the shortlist", "Compare focused options without the market noise."],
          ["03", "Visit & evaluate", "See the details and ask the questions that matter."],
          ["04", "Move with confidence", "Connect with the right parties for the next stage."],
        ].map(([n, t, d]) => (
          <div key={n}>
            <span>{n}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
