/**
 * POST /api/contact: emails contact messages and newsletter sign-ups to the
 * conference inbox through Resend. Runs as a Cloudflare Pages Function.
 * Needs the RESEND_API_KEY secret; the recipient is fixed, never taken from input.
 */
import { CONTACT_EMAIL, isValidEmail } from '../../lib/contact.js';

const RESEND_URL = 'https://api.resend.com/emails';
const FROM = `IHC 2027 Website <website@${CONTACT_EMAIL.split('@')[1]}>`;
const RESEND_TIMEOUT_MS = 10000;
const MAX_BODY_CHARS = 20000;
const LIMITS = { name: 120, email: 254, subject: 150, message: 8000 };
const FORMS = ['contact', 'newsletter'];

const reply = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });

const refuse = (status, message) => reply(status, { success: false, message });

const text = value => (typeof value === 'string' ? value.trim() : '');
// header fields must stay on one line
const oneLine = value => text(value).replace(/[\r\n\t]+/g, ' ');

const isSameSite = request => {
  try {
    return new URL(request.headers.get('Origin')).host === new URL(request.url).host;
  } catch {
    return false;
  }
};

const readFields = data => ({
  form: text(data.form),
  name: oneLine(data.name),
  email: oneLine(data.email),
  subject: oneLine(data.subject),
  message: text(data.message),
});

/** @returns {string} the problem found, or an empty string */
const findProblem = fields => {
  if (!FORMS.includes(fields.form)) return 'Unknown form.';
  if (!isValidEmail(fields.email)) return 'A valid email address is required.';
  if (fields.form === 'contact' && !(fields.name && fields.message)) return 'Name and message are required.';
  const tooLong = Object.keys(LIMITS).find(key => fields[key].length > LIMITS[key]);
  return tooLong ? `The ${tooLong} is too long.` : '';
};

const toEmail = ({ form, name, email, subject, message }) => {
  const isContact = form === 'contact';
  return {
    from: FROM,
    to: [CONTACT_EMAIL],
    reply_to: email,
    subject: `IHC 2027 - ${subject || (isContact ? 'Contact form enquiry' : 'Newsletter signup')}`,
    text: isContact
      ? `Name: ${name}\nEmail: ${email}\n\n${message}\n\nSent from the contact form on the IHC 2027 website.`
      : `New sign-up for email updates: ${email}\n\nSent from the IHC 2027 website.`,
  };
};

export async function onRequestPost({ request, env }) {
  if (!isSameSite(request)) return refuse(403, 'Not allowed.');

  let data;
  try {
    const body = await request.text();
    if (body.length > MAX_BODY_CHARS) return refuse(413, 'The message is too long.');
    data = JSON.parse(body);
  } catch {
    return refuse(400, 'The form could not be read.');
  }
  if (!data || typeof data !== 'object') return refuse(400, 'The form could not be read.');

  const fields = readFields(data);
  const problem = findProblem(fields);
  if (problem) return refuse(400, problem);

  if (!env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY is not set');
    return refuse(503, 'Email is not available.');
  }

  try {
    const response = await fetch(RESEND_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(toEmail(fields)),
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
    });
    if (!response.ok) {
      console.error('Resend refused the email', response.status, await response.text());
      return refuse(502, 'The email could not be sent.');
    }
  } catch (error) {
    console.error('Resend could not be reached', error?.name);
    return refuse(502, 'The email could not be sent.');
  }
  return reply(200, { success: true });
}
