(function () {
  'use strict';

  const notice = document.querySelector('.cookie-notice');
  const storageKey = 'tutu-india-cookie-consent';

  function hasConsent() {
    try {
      return localStorage.getItem(storageKey) === 'accepted';
    } catch {
      return false;
    }
  }

  if (hasConsent()) return;

  const summary = notice.querySelector('.cookie-notice__summary');
  const details = notice.querySelector('#cookie-notice-details');

  notice.querySelector('.cookie-notice__more').addEventListener('click', () => {
    details.hidden = false;
    summary.hidden = true;
    notice.classList.add('is-expanded');
    details.querySelector('a').focus({ preventScroll: true });
  });

  notice.querySelector('.cookie-notice__accept').addEventListener('click', () => {
    try {
      localStorage.setItem(storageKey, 'accepted');
    } catch {
      // The visitor can still dismiss the notice if browser storage is blocked.
    }
    notice.hidden = true;
  });

  window.addEventListener('pageshow', () => {
    if (hasConsent()) notice.hidden = true;
  });

  notice.hidden = false;
})();
