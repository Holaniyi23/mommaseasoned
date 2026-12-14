/* Shared helpers: WhatsApp message builders (pure, testable). */
import { SITE } from './config.js';

export function waLink(message) {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/* Turn "2026-12-25" into "Friday, December 25, 2026" without timezone drift. */
export function formatEventDate(value) {
  if (!value) return '';
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!m) return value;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return d.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function buildBookingMessage(f) {
  const lines = [
    'Hello Momma Seasoned! I would love to make a catering inquiry.',
    '',
    `Name: ${f.name || '—'}`,
    `Phone: ${f.phone || '—'}`,
    `Email: ${f.email || 'Not provided'}`,
    `Event Type: ${f.eventType || 'Not specified'}`,
    `Event Date: ${formatEventDate(f.eventDate) || 'Not specified'}`,
    `Number of Guests: ${f.guests || 'Not specified'}`,
  ];
  if (f.services?.length) lines.push(`Catering Services Needed: ${f.services.join(', ')}`);
  lines.push(
    `Food/Menu Preferences: ${f.menu || 'Not specified'}`,
    `Additional Requests: ${f.notes || 'None'}`,
    '',
    'Please let me know your availability and catering options. Thank you!',
  );
  return lines.join('\n');
}

export function buildInquiryMessage(f) {
  return [
    'Hello Momma Seasoned! I have a question.',
    '',
    `Name: ${f.name || '—'}`,
    `Email: ${f.email || 'Not provided'}`,
    `Subject: ${f.subject || 'General inquiry'}`,
    '',
    f.message || '',
  ].join('\n');
}

export function buildDishMessage(dishName) {
  return (
    `Hello Momma Seasoned! I saw ${dishName} on your website and would love to know more. ` +
    'Is it available for my event? Please let me know your catering options. Thank you!'
  );
}

export function buildServiceMessage(serviceName) {
  return (
    `Hello Momma Seasoned! I am interested in catering for: ${serviceName}. ` +
    'Please let me know your availability and options. Thank you!'
  );
}

export function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
