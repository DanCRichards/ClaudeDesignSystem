/* Newsletter — subscribe block on paper surface */
function Newsletter() {
  const [email, setEmail] = React.useState('');
  const [sent, setSent] = React.useState(false);
  return (
    <section className="dr-newsletter">
      <div className="dr-container dr-container--narrow">
        <p className="dr-eyebrow">The letter, quarterly</p>
        <h2 className="dr-newsletter__title">
          Four issues a year. <em>No</em> middle ground.
        </h2>
        <p className="dr-newsletter__lead">
          One long letter at the close of each quarter &mdash; what we learned,
          what we changed our mind about, and what we&rsquo;re paying attention to next.
        </p>
        {sent ? (
          <p className="dr-newsletter__sent">
            <span className="dr-meta" style={{ color: 'var(--dr-marigold)' }}>&#10003; Subscribed</span> &mdash;
            you&rsquo;ll hear from us at the close of Q2.
          </p>
        ) : (
          <form
            className="dr-newsletter__form"
            onSubmit={e => { e.preventDefault(); if (email) setSent(true); }}
          >
            <input
              type="email"
              required
              placeholder="you@studio.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              aria-label="Email address"
            />
            <button className="dr-btn dr-btn--primary" type="submit">Subscribe</button>
          </form>
        )}
        <p className="dr-meta dr-newsletter__fine">No tracking. Unsubscribe in one click.</p>
      </div>
    </section>
  );
}
window.Newsletter = Newsletter;
