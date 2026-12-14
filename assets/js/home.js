import { MENU_ITEMS, SERVICES, GALLERY_ITEMS } from './config.js';
import { dishCard, serviceCard, galleryFigure } from './cards.js';

/* Home: featured dishes */
const favGrid = document.getElementById('home-favorites');
if (favGrid) favGrid.innerHTML = MENU_ITEMS.map(dishCard).join('');

/* Home: event chips */
const chips = document.getElementById('home-event-chips');
if (chips) {
  chips.innerHTML = SERVICES.map(
    (s) => `<a class="event-chip" href="services.html#services">${s.name}</a>`,
  ).join('');
}

/* Home: mini gallery preview (first 6) */
const preview = document.getElementById('home-gallery-preview');
if (preview) {
  preview.innerHTML = GALLERY_ITEMS.slice(0, 6)
    .map((item, i) => galleryFigure(item, i))
    .join('');
  preview.querySelectorAll('.gallery-item').forEach((fig) => {
    fig.setAttribute('aria-label', 'View full gallery');
    fig.addEventListener('click', () => { window.location.href = 'gallery.html'; });
  });
}

/* Home: service cards preview (first 6) */
const svcGrid = document.getElementById('home-services');
if (svcGrid) svcGrid.innerHTML = SERVICES.slice(0, 6).map((s, i) => serviceCard(s, i)).join('');
