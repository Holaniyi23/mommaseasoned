/* Inline SVG icon set (stroke style + brand glyphs). */
const stroke = (inner) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

export const ICONS = {
  phone: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>`,

  /* Chat bubble with phone handset — used for WhatsApp actions */
  whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.4 1.3 4.9L2 22l5.2-1.3c1.4.8 3 1.3 4.8 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3.2.8.9-3.1-.2-.3c-.9-1.4-1.3-3-1.3-4.4C3.6 7.5 7.4 3.7 12 3.7S20.4 7.5 20.4 12 16.6 20.2 12 20.2zm4.6-6.2c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.5-1.4-1.8-.2-.3 0-.4.1-.6l.4-.5.3-.5c.1-.2.1-.3 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.2-.2 3.9 1.1 2.2 2.7 4.3 4.9 5.8 1.8 1.2 2.2 1.3 2.9 1.4.5.1 1.5-.2 1.7-.4.2-.2.8-1 .9-1.3.1-.3.1-.6-.1-.7z"/></svg>`,

  facebook: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-6.9h2.3l.4-2.9h-2.7V9.3c0-.8.3-1.4 1.5-1.4h1.2V5.2c-.3 0-1.1-.1-2-.1-2 0-3.4 1.3-3.4 3.6v2.5H8.5v2.9h2.3V21h2.7z"/></svg>`,

  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.8"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>`,

  tiktok: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 3c.4 2.2 1.8 3.6 4 3.9v3c-1.5 0-2.9-.5-4-1.3v6.6c0 3.4-2.4 5.8-5.7 5.8-3.2 0-5.6-2.4-5.6-5.6 0-3.3 2.7-5.8 6.1-5.5v3.1c-1.7-.4-3 .8-3 2.4 0 1.4 1.1 2.5 2.5 2.5 1.5 0 2.7-1.2 2.7-3V3h3z"/></svg>`,

  snapchat: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5c2.9 0 4.8 2.1 4.8 5.1 0 1.2-.2 2.3-.5 3.3.3.9 1.3 1.8 2.7 2.2.5.2.6.7.2 1-.6.5-1.5.8-2.2 1.2.2.7.3 1.4 0 2-.2.4-.8.5-1.3.2-.8-.5-2-.8-3.7-.8s-2.9.3-3.7.8c-.5.3-1.1.2-1.3-.2-.3-.6-.2-1.3 0-2-.7-.4-1.6-.7-2.2-1.2-.4-.3-.3-.8.2-1 1.4-.4 2.4-1.3 2.7-2.2-.3-1-.5-2.1-.5-3.3 0-3 1.9-5.1 4.8-5.1z"/></svg>`,

  heart: stroke('<path d="M12 20.5S3.5 15.4 3.5 9.6C3.5 6.9 5.5 5 8 5c1.6 0 3.2.9 4 2.2C12.8 5.9 14.4 5 16 5c2.5 0 4.5 1.9 4.5 4.6 0 5.8-8.5 10.9-8.5 10.9z"/>'),
  flame: stroke('<path d="M12 3c.6 3-1 4.6-2.2 6C8.6 10.4 8 11.6 8 13.3A4.3 4.3 0 0 0 12.3 17.6c2.3 0 4-1.7 4-4 0-1-.4-1.9-.9-2.7-.3 1-.9 1.8-1.8 2.2.4-2.6-.4-6.6-1.6-10.1z"/><path d="M12 21a6.5 6.5 0 0 1-6.5-6.5c0-2 1-3.8 2.2-5.4C9.6 6.9 11 5 11.2 3c2.5 2.2 3.4 4.6 3.4 6.5 0 .4 0 .8-.1 1.1.5-.4 1-1 1.3-1.8 1.7 1.6 2.7 3.5 2.7 5.7A6.5 6.5 0 0 1 12 21z"/>'),
  leaf: stroke('<path d="M5 19C5 10 11 4.5 20 4c-.5 9-6 15-15 15z"/><path d="M5 19c3-6 7-10 11-12"/>'),
  shield: stroke('<path d="M12 3l7 2.5v5c0 5-3 8.5-7 10.5C8 19 5 15.5 5 10.5v-5L12 3z"/><path d="M9 11.5l2 2 4-4.5"/>'),
  users: stroke('<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19c.8-3 3-4.5 5.5-4.5s4.7 1.5 5.5 4.5"/><circle cx="17" cy="9.5" r="2.4"/><path d="M16.5 14.6c2 .3 3.4 1.7 4 4"/>'),
  calendar: stroke('<rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
  clock: stroke('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
  star: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3.3l2.7 5.5 6 .9-4.3 4.2 1 6-5.4-2.8L6.6 20l1-6-4.3-4.2 6-.9L12 3.3z"/></svg>`,
  check: stroke('<path d="M4.5 12.5l5 5L19.5 7"/>'),
  arrow: stroke('<path d="M4 12h15M13.5 6l6 6-6 6"/>'),
  menu: stroke('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  close: stroke('<path d="M6 6l12 12M18 6L6 18"/>'),
  chevronLeft: stroke('<path d="M14.5 5L8 12l6.5 7"/>'),
  chevronRight: stroke('<path d="M9.5 5L16 12l-6.5 7"/>'),
  sparkle: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l1.8 7.2L21 11l-7.2 1.8L12 20l-1.8-7.2L3 11l7.2-1.8L12 2z"/></svg>`,
  pin: stroke('<path d="M12 21s-6.5-5.3-6.5-10.3A6.5 6.5 0 0 1 12 4a6.5 6.5 0 0 1 6.5 6.7C18.5 15.7 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.3"/>'),
  mail: stroke('<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M4 7l8 6 8-6"/>'),
};

export function socialIcon(platform) {
  return {
    Facebook: ICONS.facebook,
    Instagram: ICONS.instagram,
    TikTok: ICONS.tiktok,
    Snapchat: ICONS.snapchat,
  }[platform] || ICONS.sparkle;
}
