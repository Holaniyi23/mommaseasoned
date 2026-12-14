/* Shared init: chrome, hero year, scroll-reveal animations. */
import { mountHeader, mountFooter, mountWhatsAppFloat } from './chrome.js';

document.addEventListener('DOMContentLoaded', () => {
  mountHeader();
  mountFooter();
  mountWhatsAppFloat();

  /* Subtle reveal-on-scroll (disabled for reduced-motion users via CSS). */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }
});
