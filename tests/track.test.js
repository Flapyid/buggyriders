import { describe, it, expect, beforeEach, vi } from 'vitest';
import { trackWhatsApp, trackCall, AW_ID, WHATSAPP_LABEL, CALL_LABEL } from '../app/utils/track';

describe('conversion tracking', () => {
  beforeEach(() => {
    globalThis.window = { gtag: vi.fn(), location: { pathname: '/x' } };
  });

  it('sends a WhatsApp conversion and event', () => {
    trackWhatsApp();
    expect(window.gtag).toHaveBeenCalledWith('event', 'conversion', { send_to: `${AW_ID}/${WHATSAPP_LABEL}` });
    expect(window.gtag).toHaveBeenCalledWith('event', 'whatsapp_click', { page_path: '/x' });
  });

  it('sends a call conversion and event', () => {
    trackCall();
    expect(window.gtag).toHaveBeenCalledWith('event', 'conversion', { send_to: `${AW_ID}/${CALL_LABEL}` });
    expect(window.gtag).toHaveBeenCalledWith('event', 'phone_call_click', { page_path: '/x' });
  });

  it('does nothing without gtag', () => {
    globalThis.window = { location: { pathname: '/' } };
    expect(() => trackWhatsApp()).not.toThrow();
  });
});
