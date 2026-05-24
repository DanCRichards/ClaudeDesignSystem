/* Masthead — wordmark + nav + subscribe CTA, sticky on cream */
function Masthead({ active = 'letters' }) {
  const items = [
    { id: 'letters', label: 'Letters' },
    { id: 'notes',   label: 'Notes' },
    { id: 'archive', label: 'Archive' },
    { id: 'about',   label: 'About' },
  ];
  return (
    <header className="dr-masthead">
      <a className="dr-wordmark" href="#">
        <span>Dan</span><em>&nbsp;Richards</em>
      </a>
      <nav className="dr-nav">
        {items.map(i => (
          <a key={i.id} href={`#${i.id}`} className={i.id === active ? 'is-active' : ''}>{i.label}</a>
        ))}
      </nav>
      <div className="dr-masthead__cta">
        <span className="dr-meta">Issue 04 &middot; Spring 2026</span>
        <button className="dr-btn dr-btn--primary dr-btn--sm">Subscribe &rarr;</button>
      </div>
    </header>
  );
}
window.Masthead = Masthead;
