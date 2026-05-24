/* IssueCard — article entry with eyebrow, italic accent, byline */
function IssueCard({ eyebrow, title, accent, dek, byline, minutes, accentTone = 'violet' }) {
  const renderTitle = () => {
    if (!accent) return title;
    const parts = title.split(accent);
    return (
      <>
        {parts[0]}
        <em>{accent}</em>
        {parts[1] || ''}
      </>
    );
  };
  return (
    <article className={`dr-issue dr-issue--${accentTone}`}>
      <p className="dr-eyebrow">{eyebrow}</p>
      <h3 className="dr-issue__title">{renderTitle()}</h3>
      <p className="dr-issue__dek">{dek}</p>
      <p className="dr-meta dr-issue__byline">{byline} &middot; {minutes} min read</p>
    </article>
  );
}
window.IssueCard = IssueCard;
