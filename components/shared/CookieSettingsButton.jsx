'use client';

import { SETTINGS_EVENT } from '../../lib/consent';

export default function CookieSettingsButton() {
  return (
    <button type="button" className="footer-cookie-btn" onClick={() => window.dispatchEvent(new Event(SETTINGS_EVENT))}>
      Cookie settings
    </button>
  );
}
