/**
 * Footer Sub-Template
 * Renders a compact footer for ZenIMG with quick links and MIT license credit.
 */

export function getFooterHtml() {
  const currentYear = new Date().getFullYear();
  return `<footer class="site-footer">
  <div class="footer-container">
    <div class="footer-brand">
      <div class="footer-logo">
        <svg class="logo-mark" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
        <span>ZenIMG</span>
      </div>
      <p class="footer-tagline">SVG-first local PNG asset generator for AI agents. $0 API cost.</p>
    </div>
    <nav class="footer-links" aria-label="Footer Navigation">
      <a href="/#why-svg">Why SVG</a>
      <a href="/#styles">9 Styles</a>
      <a href="/#cli">CLI Tools</a>
      <a href="/#showcase">Showcase</a>
      <a href="https://github.com/SamSeenX/ZenIMG" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
    </nav>
  </div>
  <div class="footer-bottom">
    <p class="footer-credit">
      <span>&copy; ${currentYear} ZenIMG v1.3.0 (MIT). Built by</span>
      <a href="https://github.com/SamSeenX" target="_blank" rel="noopener noreferrer">SamSeen</a>.
    </p>
    <div class="footer-legal">
      <a href="https://github.com/SamSeenX/ZenIMG/blob/main/skills/zenimg/SKILL.md" target="_blank" rel="noopener noreferrer">SKILL.md ↗</a>
      <a href="https://github.com/SamSeenX/ZenIMG/issues" target="_blank" rel="noopener noreferrer">Issues ↗</a>
    </div>
  </div>
</footer>`;
}
