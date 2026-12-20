/**
 * dataLayer event architecture. Every key action pushes one event that Google Tag Manager
 * can route to GA4, Google Ads and Meta Pixel. Nothing here talks to a vendor directly.
 *
 * Events:
 *  - cta_click                 { cta_label, cta_location }
 *  - click_to_call             { cta_location, phone_number }
 *  - form_start                { form_name }
 *  - form_submit_attempt       { form_name }
 *  - form_validation_error     { form_name, fields }
 *  - generate_lead             { form_name, matter_type, sms_opt_in }  (only after the server confirms the save)
 *  - form_submit_error         { form_name }
 *  - faq_open                  { question }
 */
export type TrackingEvent =
  | "cta_click"
  | "click_to_call"
  | "form_start"
  | "form_submit_attempt"
  | "form_validation_error"
  | "generate_lead"
  | "form_submit_error"
  | "faq_open";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function track(event: TrackingEvent, params: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...params });
}
