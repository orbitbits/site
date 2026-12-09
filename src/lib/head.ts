// Parts of <head> shared by the site layout (components/Head.astro) and the
// documentation (components/starlight/Head.astro).
import { base } from './data';

const list = (name: string) => (base.csp[name] ?? []).join(' ');

/**
 * Content-Security-Policy of every page. `wasm` allows WebAssembly, which the
 * documentation search (Pagefind) needs.
 */
export function contentSecurityPolicy({ wasm = false } = {}): string {
  return `
      default-src 'self';
      img-src 'self' data: ${list('img-src')};
      script-src 'self' 'unsafe-inline' ${wasm ? "'wasm-unsafe-eval' " : ''}${list('script-src')};
      style-src 'self' 'unsafe-inline' ${list('style-src')};
      font-src 'self' ${list('font-src')} data:;
      connect-src 'self' ${list('connect-src')};
      frame-src ${list('frame-src')};
      form-action 'self' ${list('form-action')};
      object-src 'none';
      base-uri 'self';
  `;
}

const ga = base.google.analytics;
const analytics =
  import.meta.env.PROD && ga.enable === true && ga.id
    ? `var ga_id = ${JSON.stringify(ga.id)};
      var script = document.createElement('script');
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + ga_id;
      document.head.appendChild(script);
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', ga_id, { 'cookie_domain': 'orbitbits.com', 'anonymize_ip': true, 'cookie_flags': 'SameSite=None;Secure', 'update': true });`
    : '';

/** Registers the service worker and blocks framing. */
export const bootScript = `
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('/assets/js/sw.js')
          .catch(function (err) { console.warn('SW registration failed:', err); });
      });
    }
    // Prevent clickjacking
    if (window.top !== window.self) {
      window.top.location = window.self.location;
    }
`;

/** Loads analytics and comments only after the visitor accepted cookies. */
export const trackersScript = `
    window.activeTrackers = function() {
      ${analytics}
      // --- Disqus ---
      if (typeof loadDisqus === "function") {
        console.log("Consent received: Loading Disqus...");
        loadDisqus();
      }
    };
    const CONSENT_ID = "cookies_consent";
    if (localStorage.getItem(CONSENT_ID) === "true") {
      window.addEventListener('load', function() {
        window.activeTrackers();
      });
    }
`;
