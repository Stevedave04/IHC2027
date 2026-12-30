'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ACCEPTED, DECLINED, SETTINGS_EVENT, readChoice, saveChoice, startAnalytics, stopAnalytics,
} from '../../lib/consent';

const getStorage = () => {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
};

/** Asks before Google Analytics loads. Reopened by the "Cookie settings" button in the footer. */
export default function CookieConsent() {
  const [isOpen, setIsOpen] = useState(false);
  const bannerRef = useRef(null);
  const openerRef = useRef(null);

  useEffect(() => {
    const choice = readChoice(getStorage());
    if (choice === ACCEPTED) startAnalytics();
    if (!choice) setIsOpen(true);

    const reopen = () => {
      openerRef.current = document.activeElement;
      setIsOpen(true);
      requestAnimationFrame(() => bannerRef.current?.focus());
    };
    window.addEventListener(SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(SETTINGS_EVENT, reopen);
  }, []);

  const choose = choice => () => {
    saveChoice(getStorage(), choice);
    if (choice === ACCEPTED) startAnalytics();
    else stopAnalytics();
    setIsOpen(false);
    openerRef.current?.focus();
    openerRef.current = null;
  };

  if (!isOpen) return null;
  return (
    <section className="cookie-banner" ref={bannerRef} tabIndex={-1} aria-labelledby="cookie-title">
      <h2 className="cookie-title" id="cookie-title">May we count your visit?</h2>
      <p>
        With your permission, we use Google Analytics cookies to see how people use this site.
        The site works the same either way. <Link href="/privacy-policy#cookies">Read our cookie policy</Link>
      </p>
      <div className="cookie-actions">
        <button type="button" onClick={choose(DECLINED)}>Decline</button>
        <button type="button" onClick={choose(ACCEPTED)}>Accept</button>
      </div>
    </section>
  );
}
