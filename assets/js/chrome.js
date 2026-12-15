/* Site chrome: header, footer, floating WhatsApp button.
   Mounted by main.js into every page for a consistent experience. */
import { SITE, SERVICES, waLink } from './config.js';
import { ICONS, socialIcon } from './icons.js';

const NAV = [
  { label: 'Home', href: 'index.html', page: 'home' },
  { label: 'About', href: 'about.html', page: 'about' },
  { label: 'Services & Menu', href: 'services.html', page: 'services' },
  { label: 'Gallery', href: 'gallery.html', page: 'gallery' },
];

const currentPage = () => {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  if (path === 'about.html') return 'about';
  if (path === 'services.html') return 'services';
  if (path === 'gallery.html') return 'gallery';
  if (path === 'booking.html') return 'booking';
  return 'home';
};

export const logoSVG = (cls = '') => `
  <svg class="logo-mark ${cls}" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <circle cx="32" cy="32" r="30" fill="#741719"/>
    <circle cx="32" cy="32" r="25.5" fill="none" stroke="#E9A52B" stroke-width="2" stroke-dasharray="3 4"/>
    <text x="32" y="41.5" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="23" fill="#FFF0D8">M<tspan fill="#E9A52B">S</tspan></text>
  </svg>`;

export function mountHeader() {
  const page = currentPage();
  const genericWa = waLink(
    'Hello Momma Seasoned! I would love to make a catering inquiry. Please let me know your availability and options. Thank you!',
  );
  const header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = `
    <a class="skip-link" href="#main">Skip to content</a>
    <div class="container header-inner">
      <a class="brand" href="index.html" aria-label="Momma Seasoned — home">
        ${logoSVG()}
        <span class="brand-text">
          <span class="brand-name">Momma <em>Seasoned</em></span>
          <span class="brand-sub">Catering &amp; Homemade Food</span>
        </span>
      </a>
      <nav class="main-nav" aria-label="Primary">
        ${NAV.map(
          (l) => `<a class="nav-link${page === l.page ? ' is-active' : ''}" href="${l.href}">${l.label}</a>`,
        ).join('')}
      </nav>
      <div class="header-actions">
        <a class="header-phone" href="${SITE.phoneHref}" aria-label="Call Momma Seasoned at ${SITE.phoneDisplay}">
          <span class="icon">${ICONS.phone}</span><span class="header-phone-num">${SITE.phoneDisplay}</span>
        </a>
        <a class="btn btn-primary btn-sm header-cta" href="booking.html">Book Catering</a>
        <button class="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-nav">
          <span class="icon" data-icon-open>${ICONS.menu}</span>
          <span class="icon" data-icon-close hidden>${ICONS.close}</span>
        </button>
      </div>
    </div>
    <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile" hidden>
      ${NAV.map(
        (l) => `<a class="mobile-link${page === l.page ? ' is-active' : ''}" href="${l.href}">${l.label}</a>`,
      ).join('')}
      <a class="mobile-link${page === 'booking' ? ' is-active' : ''}" href="booking.html">Book Now</a>
      <div class="mobile-nav-ctas">
        <a class="btn btn-whatsapp" href="${genericWa}" target="_blank" rel="noopener">
          <span class="icon">${ICONS.whatsapp}</span> Book on WhatsApp
        </a>
        <a class="btn btn-outline" href="${SITE.phoneHref}">
          <span class="icon">${ICONS.phone}</span> Call ${SITE.phoneDisplay}
        </a>
      </div>
    </nav>`;
  document.body.prepend(header);

  /* Mobile menu toggle */
  const btn = header.querySelector('.menu-btn');
  const panel = header.querySelector('.mobile-nav');
  btn.addEventListener('click', () => {
    const open = panel.hidden;
    panel.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    btn.querySelector('[data-icon-open]').hidden = open;
    btn.querySelector('[data-icon-close]').hidden = !open;
    document.body.classList.toggle('nav-open', open);
  });
  panel.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      panel.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', 'Open menu');
      btn.querySelector('[data-icon-open]').hidden = false;
      btn.querySelector('[data-icon-close]').hidden = true;
      document.body.classList.remove('nav-open');
    }),
  );
  /* Escape closes the drawer; resizing to desktop width resets it closed */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) btn.click();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 920 && !panel.hidden) btn.click();
  });
}

function socialLinksHTML(extraClass = '') {
  return SITE.socials
    .map(
      (s) =>
        `<a class="social-btn ${extraClass}" href="${s.url}" target="_blank" rel="noopener" aria-label="Momma Seasoned on ${s.platform} — ${s.handle}" title="${s.platform} ${s.handle}">${socialIcon(s.platform)}</a>`,
    )
    .join('');
}

export function mountFooter() {
  const year = new Date().getFullYear();
  const genericWa = waLink(
    'Hello Momma Seasoned! I would love to make a catering inquiry. Please let me know your availability and options. Thank you!',
  );
  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = `
    <div class="container footer-grid">
      <div class="footer-brand">
        <a class="brand brand-light" href="index.html" aria-label="Momma Seasoned — home">
          ${logoSVG()}
          <span class="brand-text">
            <span class="brand-name">Momma <em>Seasoned</em></span>
            <span class="brand-sub">Catering &amp; Homemade Food</span>
          </span>
        </a>
        <p class="footer-tagline">${SITE.tagline}</p>
        <p class="footer-script">We bring the flavor, you bring the people!</p>
        <div class="footer-socials">${socialLinksHTML()}</div>
      </div>
      <nav class="footer-col" aria-label="Footer">
        <h3>Explore</h3>
        <a href="index.html">Home</a>
        <a href="about.html">About Us</a>
        <a href="services.html">Services &amp; Menu</a>
        <a href="gallery.html">Gallery</a>
        <a href="booking.html">Book Now</a>
      </nav>
      <nav class="footer-col" aria-label="Catering services">
        <h3>What We Cater</h3>
        ${SERVICES.slice(0, 6)
          .map((s) => `<a href="services.html#services">${s.name}</a>`)
          .join('')}
        <a href="services.html#services">All occasions →</a>
      </nav>
      <div class="footer-col footer-contact">
        <h3>Get in Touch</h3>
        <p class="footer-contact-name">${SITE.contactName}</p>
        <a class="footer-contact-link" href="${SITE.phoneHref}">
          <span class="icon">${ICONS.phone}</span> ${SITE.phoneDisplay}
        </a>
        <a class="btn btn-whatsapp btn-sm" href="${genericWa}" target="_blank" rel="noopener">
          <span class="icon">${ICONS.whatsapp}</span> Chat on WhatsApp
        </a>
        <ul class="footer-handles">
          ${SITE.socials
            .map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${s.platform}: ${s.handle}</a></li>`)
            .join('')}
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container footer-bottom-inner">
        <p>© ${year} Momma Seasoned. Homemade catering, served with love.</p>
        <p class="footer-note">Catering requests are sent via WhatsApp — we confirm every booking personally.</p>
      </div>
    </div>`;
  document.body.appendChild(footer);
}

export function mountWhatsAppFloat() {
  const genericWa = waLink(
    'Hello Momma Seasoned! I would love to make a catering inquiry. Please let me know your availability and options. Thank you!',
  );
  const a = document.createElement('a');
  a.className = 'wa-float';
  a.href = genericWa;
  a.target = '_blank';
  a.rel = 'noopener';
  a.setAttribute('aria-label', 'Book catering on WhatsApp with Momma Seasoned');
  a.innerHTML = `<span class="wa-float-icon">${ICONS.whatsapp}</span><span class="wa-float-label">Book on WhatsApp</span>`;
  document.body.appendChild(a);
}
