// Fires the Google Ads conversion used for WhatsApp, call and enquiry clicks.
export function trackConversion() {
  try {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "conversion", {
        send_to: "AW-590496370/LVlICOGz4qgbEPKEyZkC",
      });
    }
  } catch (_) {}
}
