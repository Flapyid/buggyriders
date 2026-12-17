// Google Ads conversion tracking for WhatsApp and phone-call clicks.
//
// WhatsApp clicks and call clicks are sent as two separate conversions so
// Google Ads can report (and optimise for) each one on its own.
// Set the labels of the "WhatsApp click" and "Phone call click" conversion
// actions in the hosting env vars. Until they are set, both fall back to the
// existing "Book appointment" label so tracking never stops.
export const AW_ID = "AW-590496370";
const FALLBACK_LABEL = "LVlICOGz4qgbEPKEyZkC";

export const WHATSAPP_LABEL =
  process.env.NEXT_PUBLIC_AW_WHATSAPP_LABEL || FALLBACK_LABEL;
export const CALL_LABEL = process.env.NEXT_PUBLIC_AW_CALL_LABEL || FALLBACK_LABEL;

function fire(label, eventName) {
  try {
    if (typeof window === "undefined" || typeof window.gtag !== "function") return;
    window.gtag("event", "conversion", { send_to: `${AW_ID}/${label}` });
    // Plain event too, so GA4 / GTM can pick it up if connected later.
    window.gtag("event", eventName, { page_path: window.location.pathname });
  } catch (_) {}
}

export function trackWhatsApp() {
  fire(WHATSAPP_LABEL, "whatsapp_click");
}

export function trackCall() {
  fire(CALL_LABEL, "phone_call_click");
}

// Kept for older imports: treated as a WhatsApp click.
export const trackConversion = trackWhatsApp;
