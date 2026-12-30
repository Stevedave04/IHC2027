/** Analytics consent: what the visitor chose, and loading Google Analytics only if they accepted. */
export const GA_ID = 'G-00EC3VS8QC';
export const SETTINGS_EVENT = 'ihc:cookie-settings';
export const ACCEPTED = 'accepted';
export const DECLINED = 'declined';

const STORAGE_KEY = 'ihc-analytics-consent';
const DAY_SECONDS = 86400;
// ask again after about six months, and let the analytics cookies lapse at the same time
const CONSENT_DAYS = 180;
const CONSENT_MS = CONSENT_DAYS * DAY_SECONDS * 1000;
const DISABLE_FLAG = `ga-disable-${GA_ID}`;

/** @returns {'accepted'|'declined'|null} null when there is no choice still in date */
export const readChoice = (storage, now = Date.now()) => {
  try {
    const { choice, at } = JSON.parse(storage.getItem(STORAGE_KEY)) || {};
    const inDate = now - at >= 0 && now - at < CONSENT_MS;
    return inDate && [ACCEPTED, DECLINED].includes(choice) ? choice : null;
  } catch {
    return null; // storage blocked or unreadable: ask again
  }
};

export const saveChoice = (storage, choice, now = Date.now()) => {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify({ choice, at: now }));
  } catch {
    // storage blocked: the choice lasts for this page view only
  }
};

/** Load Google Analytics once, with its advertising features off. Skipped in local development. */
export function startAnalytics() {
  if (window.location.hostname === 'localhost') return;
  window[DISABLE_FLAG] = false;
  if (window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_expires: CONSENT_DAYS * DAY_SECONDS,
  });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

/** Stop any further measurement and delete the analytics cookies. */
export function stopAnalytics() {
  window[DISABLE_FLAG] = true;
  const labels = window.location.hostname.split('.');
  const domains = ['', ...labels.map((_, i) => `; domain=${labels.slice(i).join('.')}`)];
  document.cookie
    .split('; ')
    .map(cookie => cookie.split('=')[0])
    .filter(name => name.startsWith('_ga'))
    .forEach(name => domains.forEach(domain => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    }));
}
