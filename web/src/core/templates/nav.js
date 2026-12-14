/**
 * Navigation Sub-Template
 * Manages navigation items, active link states, and accessible nav list markup.
 */

export const NAV_ITEMS = [
  { label: 'Why SVG', href: '/#why-svg' },
  { label: '9 Styles', href: '/#styles' },
  { label: 'CLI Tools', href: '/#cli' },
  { label: 'Showcase', href: '/#showcase' },
  { label: 'SKILL.md', href: 'https://github.com/SamSeenX/ZenIMG/blob/main/skills/zenimg/SKILL.md' },
  { label: 'GitHub ↗', href: 'https://github.com/SamSeenX/ZenIMG' }
];

export function getNavHtml(currentPath = '/') {
  const navLinks = NAV_ITEMS.map((item) => {
    const isExternal = item.href.startsWith('http');
    const isActive = !isExternal && item.href === '/' && (currentPath === '/' || currentPath === '/index.html');
    const activeAttr = isActive ? ' class="nav-link active" aria-current="page"' : ' class="nav-link"';
    const externalAttr = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<li><a href="${item.href}"${activeAttr}${externalAttr}>${item.label}</a></li>`;
  }).join('\n        ');

  return `<nav id="site-nav" class="site-nav" aria-label="Main Navigation">
      <ul class="nav-list">
        ${navLinks}
      </ul>
    </nav>`;
}
