/* Page furniture initializer (loaded on every page):
   - fills [data-icon] placeholders with SVG icons
   - fills [data-stars] testimonial placeholders
   - builds the marquee ribbon text
   - syncs hero/about imagery from central config (owner-editable)
   - rewrites [data-wa-generic] links with the configured WhatsApp number */
import { ICONS } from './icons.js';
import { HERO_IMAGES, SITE } from './config.js';

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-icon]').forEach((el) => {
    const icon = ICONS[el.dataset.icon];
    if (icon) el.innerHTML = icon;
  });

  document.querySelectorAll('[data-stars]').forEach((el) => {
    const n = Math.min(5, Math.max(1, Number(el.dataset.stars) || 5));
    el.innerHTML = ICONS.star.repeat(n);
    el.setAttribute('aria-label', `${n} star placeholder`);
  });

  const ribbon = document.getElementById('ribbon-track');
  if (ribbon) {
    const phrases = [
      'Great Food', 'Made Fresh', 'Served With Love',
      'All the Flavor With Momma', 'Good People • Good Vibes • Great Food',
    ];
    const seq = phrases.map((p) => `<span>${p} <span class="star">✦</span></span>`).join('');
    ribbon.innerHTML = `<span style="display:contents">${seq}</span><span style="display:contents" aria-hidden="true">${seq}</span>`;
  }

  document.querySelectorAll('[data-hero]').forEach((img) => {
    const src = HERO_IMAGES[img.dataset.hero];
    if (src) img.src = src;
  });

  document.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => {
      if (!img.src.includes(SITE.fallbackImage)) img.src = SITE.fallbackImage;
    }, { once: true });
  });

  /* Keep hardcoded WhatsApp hrefs in sync with config number, preserving message text */
  document.querySelectorAll('[data-wa-generic]').forEach((a) => {
    try {
      const url = new URL(a.href);
      const text = url.searchParams.get('text') || '';
      a.href = `https://wa.me/${SITE.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
    } catch { /* leave href as authored */ }
  });
});
