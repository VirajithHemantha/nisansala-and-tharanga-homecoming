import { wedding } from '../config';

/**
 * Invitation links look like {baseURL}/{guestName}?p={prefix code}.
 * "Dear" is only a message style, so it adds no code: {baseURL}/{guestName}.
 */
export const PREFIXES = [
  { label: 'Mr.', code: 'mr' },
  { label: 'Mrs.', code: 'mrs' },
  { label: 'Miss', code: 'miss' },
  { label: 'Mr. & Mrs.', code: 'mr-mrs' },
  { label: 'Family', code: 'family' },
  { label: 'Dear', code: '' },
] as const;

export type PrefixCode = (typeof PREFIXES)[number]['code'];

const cleanName = (name: string) => name.trim().replace(/\s+/g, ' ');

export function getDisplayName(code: string, guestName: string): string {
  const name = cleanName(guestName);
  if (!name || !code) return name;
  if (code === 'family') return `${name} and Family`;
  const prefix = PREFIXES.find((p) => p.code === code);
  return prefix ? `${prefix.label} ${name}` : name;
}

/** The only place the word "Dear" is added. */
export const getGreeting = (displayName: string) => `Dear ${displayName}`;

export function buildInviteLink(baseUrl: string, code: string, guestName: string): string {
  // Also escape the characters encodeURIComponent leaves alone, since chat apps
  // can cut a link short at them.
  const path = encodeURIComponent(cleanName(guestName)).replace(
    /[!'()*~]/g,
    (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`,
  );
  return `${baseUrl}/${path}${code ? `?p=${code}` : ''}`;
}

export function buildInviteMessage(displayName: string, link: string): string {
  return `${getGreeting(displayName)} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${wedding.groom.name} & ${wedding.bride.name}`;
}

/** Display name of the guest the current URL was made for, or '' for the plain invitation. */
export function getGuestFromUrl(): string {
  const segment = window.location.pathname.replace(/^\/+|\/+$/g, '');
  let name = segment;
  try {
    name = decodeURIComponent(segment);
  } catch {
    // Malformed escape sequence: show the raw text rather than crash.
  }
  return getDisplayName(new URLSearchParams(window.location.search).get('p') ?? '', name);
}
