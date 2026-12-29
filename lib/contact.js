/** Shared contact details and form helpers used by every form on the site. */
export const CONTACT_EMAIL = 'john@irishhypnotherapyconference.ie';
/** Handled by functions/api/contact.js */
export const FORM_ENDPOINT = '/api/contact';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** @param {string} value @returns {boolean} */
export const isValidEmail = value => EMAIL_PATTERN.test(value.trim());

const SEND_TIMEOUT_MS = 20000;

/**
 * Send a form payload to the form endpoint.
 * The reply body has to say success before a message counts as sent.
 * @param {Record<string, string>} payload
 * @returns {Promise<void>} rejects when the send fails, is refused or times out
 */
export async function sendForm(payload) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SEND_TIMEOUT_MS);
  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`Form endpoint responded ${response.status}`);
    const result = await response.json();
    if (String(result?.success) !== 'true') {
      throw new Error(`Form endpoint refused the message: ${result?.message || 'no reason given'}`);
    }
  } finally {
    clearTimeout(timer);
  }
}
