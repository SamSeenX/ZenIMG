import { themeManager } from './core/theme-manager.js';
import { initStylesShowcase } from './core/styles-showcase.js';

function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const nav = document.getElementById('site-nav');
  if (!menuBtn || !nav) return;

  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = nav.classList.toggle('is-open');
    menuBtn.classList.toggle('is-active', isOpen);
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (e) => {
    if (nav.classList.contains('is-open') && !nav.contains(e.target) && !menuBtn.contains(e.target)) {
      nav.classList.remove('is-open');
      menuBtn.classList.remove('is-active');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

async function copyTextWithFeedback(btn, text, labelEl) {
  const originalText = labelEl.textContent;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Visual confirmation even if clipboard permission is restricted
  }
  labelEl.textContent = 'Copied';
  btn.classList.add('is-copied');
  setTimeout(() => {
    labelEl.textContent = originalText;
    btn.classList.remove('is-copied');
  }, 1800);
}

function initCopyButtons() {
  const heroCopyBtn = document.getElementById('copy-cmd-btn');
  const heroCodeEl = document.getElementById('copy-cmd-text');
  if (heroCopyBtn && heroCodeEl) {
    heroCopyBtn.addEventListener('click', () => {
      const labelEl = heroCopyBtn.querySelector('.copy-label') || heroCopyBtn;
      copyTextWithFeedback(heroCopyBtn, heroCodeEl.innerText.trim(), labelEl);
    });
  }

  document.querySelectorAll('[data-copy-cmd]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cmd = btn.getAttribute('data-copy-cmd') || '';
      copyTextWithFeedback(btn, cmd, btn);
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  themeManager.init();
  initMobileMenu();
  initCopyButtons();
  initStylesShowcase();
});
