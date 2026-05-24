/* Footer — sigil + columns + colophon */
function Footer() {
  return (
    <footer className="dr-footer">
      <div className="dr-container dr-footer__inner">
        <div className="dr-footer__brand">
          <div className="dr-sigil">D<em>R</em></div>
          <p className="dr-meta">Letters from the desk, since 2022.</p>
        </div>
        <div className="dr-footer__cols">
          <div>
            <p className="dr-footer__heading">Read</p>
            <a href="#">Letters</a>
            <a href="#">Notes</a>
            <a href="#">Archive</a>
          </div>
          <div>
            <p className="dr-footer__heading">Studio</p>
            <a href="#">About</a>
            <a href="#">Press</a>
            <a href="#">Contact</a>
          </div>
          <div>
            <p className="dr-footer__heading">Elsewhere</p>
            <a href="#">RSS</a>
            <a href="#">X</a>
            <a href="#">LinkedIn</a>
          </div>
        </div>
      </div>
      <div className="dr-container dr-footer__colophon">
        <span className="dr-meta">&copy; 2026 Richards &amp; Co.</span>
        <span className="dr-meta">Set in Instrument Serif &amp; DM Sans</span>
      </div>
    </footer>
  );
}
window.Footer = Footer;
