/**
 * Links and contact details used across the site, kept in one place.
 */

export const SOCIALS = [
  { label: 'X', handle: '@marcos_placona', href: 'https://x.com/marcos_placona' },
  { label: 'GitHub', handle: 'mplacona', href: 'https://github.com/mplacona' },
  { label: 'LinkedIn', handle: 'marcosplacona', href: 'https://www.linkedin.com/in/marcosplacona' },
  { label: 'YouTube', handle: '@mplacona', href: 'https://www.youtube.com/@mplacona' }
] as const;

/** Public contact address on this domain. It is also the support address on every app page. */
export const CONTACT_EMAIL = 'marcos@placona.co.uk';

/**
 * Hosted signup page for "Get the next experiment".
 *
 * Set the PUBLIC_SIGNUP_URL repository variable (or put the https URL in
 * DEFAULT_SIGNUP_URL below) and every call to action links straight to that page.
 * While it is empty the site makes no signup claim: the call to action opens an
 * email to CONTACT_EMAIL asking to hear about the next experiment instead.
 */
const DEFAULT_SIGNUP_URL = '';

function httpsUrl(value: unknown): string | undefined {
  if (typeof value !== 'string' || !value.trim()) return undefined;
  try {
    const url = new URL(value.trim());
    return url.protocol === 'https:' ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export const SIGNUP_URL: string | undefined =
  httpsUrl(import.meta.env.PUBLIC_SIGNUP_URL) ?? httpsUrl(DEFAULT_SIGNUP_URL);

const requestSubject = 'Send me the next experiment';
const requestBody = 'Hello Marcos,\n\nPlease send me the next experiment when it is out.\n';
export const SIGNUP_FALLBACK_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(requestSubject)}&body=${encodeURIComponent(requestBody)}`;
