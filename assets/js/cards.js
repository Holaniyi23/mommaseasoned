/* Shared card renderers for dishes, services and gallery items. */
import { SITE } from './config.js';
import { waLink, buildDishMessage, buildServiceMessage, escapeHtml } from './utils.js';
import { ICONS } from './icons.js';

export const imgFallback = `onerror="this.onerror=null;this.src='${SITE.fallbackImage}'"`;

export function dishCard(dish) {
  return `
    <article class="dish-card reveal">
      <div class="dish-media">
        <img src="${dish.image}" alt="${escapeHtml(dish.alt || dish.name)}" loading="lazy" ${imgFallback}>
        ${dish.tag ? `<span class="dish-tag">${escapeHtml(dish.tag)}</span>` : ''}
      </div>
      <div class="dish-body">
        <h3>${escapeHtml(dish.name)}</h3>
        <p>${escapeHtml(dish.description)}</p>
        <a class="dish-ask" href="${waLink(buildDishMessage(dish.name))}" target="_blank" rel="noopener">
          <span class="icon">${ICONS.whatsapp}</span> Ask about this dish
        </a>
      </div>
    </article>`;
}

export function serviceCard(service, index) {
  return `
    <article class="service-card reveal" ${index !== undefined ? `style="--d:${(index % 3) * 90}ms"` : ''}>
      ${service.image ? `<div class="service-media"><img src="${service.image}" alt="${escapeHtml(service.name)} catering by Momma Seasoned" loading="lazy" ${imgFallback}></div>` : ''}
      <div class="service-body">
        <h3>${escapeHtml(service.name)}</h3>
        <p>${escapeHtml(service.description)}</p>
        <div class="service-actions">
          <a class="btn btn-primary btn-sm" href="booking.html?event=${encodeURIComponent(service.name)}">Plan this event</a>
          <a class="text-link" href="${waLink(buildServiceMessage(service.name))}" target="_blank" rel="noopener">WhatsApp us</a>
        </div>
      </div>
    </article>`;
}

export function galleryFigure(item, i) {
  return `
    <figure class="gallery-item reveal" data-index="${i}" tabindex="0" role="button"
      aria-label="View photo: ${escapeHtml(item.caption)}">
      <img src="${item.image}" alt="${escapeHtml(item.alt || item.caption)}" loading="lazy" ${imgFallback}>
      <figcaption><span>${escapeHtml(item.caption)}</span></figcaption>
    </figure>`;
}
