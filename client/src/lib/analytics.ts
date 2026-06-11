const GA4_ID = import.meta.env.VITE_GA4_ID as string | undefined;
const FB_PIXEL_ID = import.meta.env.VITE_FB_PIXEL_ID as string | undefined;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

let analyticsInitialized = false;

function initGA4() {
  if (!GA4_ID) return;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
  document.head.appendChild(script);
  window.dataLayer = window.dataLayer || [];
  // GA4 requires the Arguments object in dataLayer — rest params break it
  // eslint-disable-next-line prefer-rest-params
  window.gtag = function () { window.dataLayer!.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", GA4_ID, { anonymize_ip: true });
}

function initFacebookPixel() {
  if (!FB_PIXEL_ID) return;
  (function (f: Window & typeof globalThis, b: Document, e: string, v: string) {
    if (f.fbq) return;
    const n = (f.fbq = function (...args: unknown[]) {
      if ((n as unknown as { callMethod?: (...a: unknown[]) => void }).callMethod) {
        (n as unknown as { callMethod: (...a: unknown[]) => void }).callMethod(...args);
      } else {
        (n as unknown as { queue: unknown[] }).queue.push(args);
      }
    });
    (n as unknown as { push: unknown }).push = n;
    (n as unknown as { loaded: boolean }).loaded = true;
    (n as unknown as { version: string }).version = "2.0";
    (n as unknown as { queue: unknown[] }).queue = [];
    const t = b.createElement(e) as HTMLScriptElement;
    t.async = true;
    t.src = v;
    const s = b.getElementsByTagName(e)[0];
    s.parentNode!.insertBefore(t, s);
  })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  window.fbq!("init", FB_PIXEL_ID);
  window.fbq!("track", "PageView");
}

export function initAnalytics() {
  if (analyticsInitialized) return;
  analyticsInitialized = true;
  initGA4();
  initFacebookPixel();
}

export function trackEvent(name: string, params?: Record<string, unknown>) {
  if (window.gtag && GA4_ID) {
    window.gtag("event", name, params ?? {});
  }
  if (window.fbq && FB_PIXEL_ID) {
    window.fbq("trackCustom", name, params ?? {});
  }
}
