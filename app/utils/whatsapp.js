import { PHNumber } from "../phone";
import { trackWhatsApp } from "./track";

// Remembers where a visitor came from (Google Ads, Meta ads or plain website)
// so every WhatsApp message from the site starts with a visible source tag.
const KEY = "br_lead_source";
const TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

export function captureLeadSource() {
  if (typeof window === "undefined") return;
  try {
    const p = new URLSearchParams(window.location.search);
    const utm = (p.get("utm_source") || "").toLowerCase();
    let src = null;
    if (p.get("gclid") || p.get("gbraid") || p.get("wbraid") || utm === "google") src = "GOOGLE AD";
    else if (p.get("fbclid") || ["facebook", "instagram", "meta", "fb", "ig"].includes(utm)) src = "META AD";
    if (src) localStorage.setItem(KEY, JSON.stringify({ src, at: Date.now() }));
  } catch (_) {}
}

export function leadSource() {
  if (typeof window === "undefined") return "WEBSITE";
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "null");
    if (v && v.src && Date.now() - v.at < TTL_MS) return v.src;
  } catch (_) {}
  return "WEBSITE";
}

export function tagMessage(text) {
  const src = leadSource();
  const icon = src === "WEBSITE" ? "🌐" : "📢";
  return `${icon} *${src} ENQUIRY*\n${String(text).trim()}`;
}

export function waUrl(text) {
  return `https://wa.me/${PHNumber}?text=${encodeURIComponent(tagMessage(text))}`;
}

// Opens WhatsApp with a source-tagged message and records the conversion.
export function openWhatsApp(text) {
  trackWhatsApp();
  if (typeof window !== "undefined") window.open(waUrl(text), "_blank");
}
