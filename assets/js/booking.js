/* Booking page logic:
   1) Booking form → validated → prefilled WhatsApp message (wa.me link).
   2) General inquiry form → WhatsApp fallback (no email backend configured),
      clearly disclosed to the visitor. No fake "email sent" claims. */
import { SERVICES, MENU_ITEMS, SITE } from './config.js';
import { waLink, buildBookingMessage, buildInquiryMessage } from './utils.js';
import { socialIcon } from './icons.js';

const $ = (s, root = document) => root.querySelector(s);

/* ---------- Event type dropdown (from config) + preselect via ?event= ---------- */
const eventSelect = $('#booking-event-type');
if (eventSelect) {
  const opts = [...SERVICES.map((s) => s.name), 'Other Special Occasion'];
  const preset = new URLSearchParams(window.location.search).get('event');
  eventSelect.innerHTML =
    '<option value="">Select your event type…</option>' +
    opts
      .map((o) => `<option value="${o}"${o === preset ? ' selected' : ''}>${o}</option>`)
      .join('');
  if (preset && opts.includes(preset)) eventSelect.value = preset;
}

/* ---------- Min event date = today ---------- */
const dateInput = $('#booking-date');
if (dateInput) {
  const t = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  dateInput.min = `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`;
}

/* ---------- Helpers ---------- */
function setError(input, msg) {
  const wrap = input.closest('.field');
  const err = wrap?.querySelector('.field-error');
  input.classList.toggle('is-invalid', Boolean(msg));
  input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  if (err) err.textContent = msg || '';
  return !msg;
}

function readBookingForm() {
  const services = [...document.querySelectorAll('input[name="booking-services"]:checked')].map((i) => i.value);
  return {
    name: $('#booking-name')?.value.trim() || '',
    phone: $('#booking-phone')?.value.trim() || '',
    email: $('#booking-email')?.value.trim() || '',
    eventType: eventSelect?.value || '',
    eventDate: dateInput?.value || '',
    guests: $('#booking-guests')?.value.trim() || '',
    services,
    menu: $('#booking-menu')?.value.trim() || '',
    notes: $('#booking-notes')?.value.trim() || '',
  };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* ---------- Live WhatsApp message preview ---------- */
const previewText = $('#wa-preview-text');
function updatePreview() {
  if (previewText) previewText.textContent = buildBookingMessage(readBookingForm());
}
const bookingForm = $('#booking-form');
if (bookingForm) {
  bookingForm.addEventListener('input', updatePreview);
  bookingForm.addEventListener('change', updatePreview);
  updatePreview();
}

/* ---------- Booking submit ---------- */
if (bookingForm) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#booking-name');
    const phone = $('#booking-phone');
    const email = $('#booking-email');
    const data = readBookingForm();

    let ok = true;
    ok = setError(name, data.name ? '' : 'Please enter your full name.') && ok;
    ok = setError(phone, data.phone ? '' : 'Please enter your phone number.') && ok;
    if (data.phone && data.phone.replace(/\D/g, '').length < 7) {
      ok = setError(phone, 'Please enter a valid phone number.') && ok;
    }
    if (data.email && !EMAIL_RE.test(data.email)) {
      ok = setError(email, 'Please enter a valid email address (or leave it blank).') && ok;
    } else {
      setError(email, '');
    }
    ok = setError(dateInput, data.eventDate ? '' : 'Please choose your event date.') && ok;

    if (!ok) {
      bookingForm.querySelector('.is-invalid')?.focus();
      return;
    }

    const url = waLink(buildBookingMessage(data));
    window.open(url, '_blank', 'noopener');
  });
}

/* ---------- General inquiry (WhatsApp fallback, honestly labeled) ---------- */
const inquiryForm = $('#inquiry-form');
if (inquiryForm) {
  const status = $('#inquiry-status');
  inquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#inquiry-name');
    const email = $('#inquiry-email');
    const data = {
      name: name.value.trim(),
      email: email.value.trim(),
      subject: $('#inquiry-subject').value.trim(),
      message: $('#inquiry-message').value.trim(),
    };

    let ok = true;
    ok = setError(name, data.name ? '' : 'Please enter your name.') && ok;
    ok = setError(email, data.email && !EMAIL_RE.test(data.email) ? 'Please enter a valid email address.' : '') && ok;
    ok = setError($('#inquiry-message'), data.message ? '' : 'Please write your message.') && ok;
    if (!ok) {
      inquiryForm.querySelector('.is-invalid')?.focus();
      return;
    }

    if (status) {
      status.hidden = false;
      status.innerHTML =
        'Opening WhatsApp with your message prefilled — just press <strong>Send</strong> and we will reply there. ' +
        '(This page does not have an email service connected, so WhatsApp is how your message reaches us.)';
    }
    window.open(waLink(buildInquiryMessage(data)), '_blank', 'noopener');
  });
}

/* ---------- Menu suggestions (datalist from featured dishes) ---------- */
const datalist = document.getElementById('menu-suggestions');
if (datalist) {
  datalist.innerHTML = MENU_ITEMS.map((d) => `<option value="${d.name}">`).join('');
}

/* ---------- Social links in the contact card ---------- */
const socialBox = document.getElementById('contact-socials');
if (socialBox) {
  socialBox.innerHTML = SITE.socials
    .map(
      (s) =>
        `<a class="social-btn" href="${s.url}" target="_blank" rel="noopener" aria-label="Momma Seasoned on ${s.platform} — ${s.handle}" title="${s.platform} ${s.handle}">${socialIcon(s.platform)}</a>`,
    )
    .join('');
}

/* Contact quick actions are plain links in the HTML; surface number for debugging/QA */
export const BOOKING_WHATSAPP = `https://wa.me/${SITE.whatsappNumber}`;
