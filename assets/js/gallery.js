/* Gallery page: masonry grid + accessible lightbox with keyboard support. */
import { GALLERY_ITEMS, SITE } from './config.js';
import { galleryFigure } from './cards.js';
import { ICONS } from './icons.js';

const grid = document.getElementById('gallery-grid');
if (grid) {
  grid.innerHTML = GALLERY_ITEMS.map((item, i) => galleryFigure(item, i)).join('');
}

const lightbox = document.getElementById('lightbox');
if (lightbox && grid) {
  const imgEl = lightbox.querySelector('.lightbox-img');
  const captionEl = lightbox.querySelector('.lightbox-caption');
  const counterEl = lightbox.querySelector('.lightbox-counter');
  const prevBtn = lightbox.querySelector('[data-prev]');
  const nextBtn = lightbox.querySelector('[data-next]');
  const closeBtn = lightbox.querySelector('[data-close]');
  let current = 0;
  let lastFocus = null;

  const show = (i) => {
    current = (i + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[current];
    imgEl.src = item.image;
    imgEl.alt = item.alt || item.caption;
    imgEl.onerror = () => { imgEl.onerror = null; imgEl.src = SITE.fallbackImage; };
    captionEl.textContent = item.caption;
    counterEl.textContent = `${current + 1} / ${GALLERY_ITEMS.length}`;
    lightbox.querySelectorAll('.lightbox-btn').forEach((b) => b.removeAttribute('disabled'));
  };

  const open = (i) => {
    lastFocus = document.activeElement;
    show(i);
    lightbox.hidden = false;
    document.body.classList.add('lightbox-open');
    requestAnimationFrame(() => closeBtn.focus());
  };

  const close = () => {
    lightbox.hidden = true;
    document.body.classList.remove('lightbox-open');
    if (lastFocus) lastFocus.focus();
  };

  grid.addEventListener('click', (e) => {
    const fig = e.target.closest('.gallery-item');
    if (fig) open(Number(fig.dataset.index));
  });
  grid.addEventListener('keydown', (e) => {
    const fig = e.target.closest('.gallery-item');
    if (fig && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      open(Number(fig.dataset.index));
    }
  });

  prevBtn.innerHTML = ICONS.chevronLeft;
  nextBtn.innerHTML = ICONS.chevronRight;
  closeBtn.innerHTML = ICONS.close;

  prevBtn.addEventListener('click', () => show(current - 1));
  nextBtn.addEventListener('click', () => show(current + 1));
  closeBtn.addEventListener('click', close);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });

  /* Touch swipe */
  let touchX = null;
  lightbox.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  lightbox.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 48) show(current + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });
}
