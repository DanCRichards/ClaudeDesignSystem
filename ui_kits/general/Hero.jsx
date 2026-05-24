/* Hero — full-bleed plum, eyebrow + display headline + lead + one CTA */
function Hero() {
  return (
    <section className="dr-hero">
      <div className="dr-container">
        <p className="dr-eyebrow dr-eyebrow--inverse">From the desk &middot; No. 04</p>
        <h1 className="dr-hero__title">
          The quiet patience of <em>compounding</em>.
        </h1>
        <p className="dr-hero__lead">
          Eighty&#8209;three founders, twelve sectors, one thesis &mdash; and what the
          last twelve quarters taught us about the bets that age well.
        </p>
        <div className="dr-hero__actions">
          <button className="dr-btn dr-btn--primary">Read the letter</button>
          <a href="#archive" className="dr-link dr-link--inverse">Browse the archive &rarr;</a>
        </div>
      </div>
    </section>
  );
}
window.Hero = Hero;
