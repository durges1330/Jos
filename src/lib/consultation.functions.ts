import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { consultationSubmissionSchema, looksLikeSpam, normalizePhone } from "./consultation.schema";

type SheetPayload = {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  city: string;
  matterType: string;
  smsConsent: boolean;
  sourcePage: string;
  suspectedSpam: boolean;
};

async function appendToGoogleSheet(payload: SheetPayload): Promise<boolean> {
  const webhookUrl = process.env["GOOGLE_SHEETS_WEBHOOK_URL"]?.trim();
  if (!webhookUrl) {
    return false;
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "follow",
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error("google sheet webhook returned non-OK status:", response.status);
      return false;
    }

    const body = (await response.json().catch(() => null)) as { ok?: boolean } | null;
    if (body && body.ok === false) {
      console.error("google sheet webhook reported failure");
      return false;
    }

    return true;
  } catch (err) {
    console.error("google sheet webhook failed:", err instanceof Error ? err.message : String(err));
    return false;
  }
}

export const submitConsultation = createServerFn({ method: "POST" })
  .inputValidator((input) => consultationSubmissionSchema.parse(input))
  .handler(async ({ data }): Promise<{ ok: boolean }> => {
    const id = crypto.randomUUID();
    const spam = looksLikeSpam(data);
    const phone = normalizePhone(data.phone) ?? data.phone;
    const email = data.email.toLowerCase();

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("consultation_requests").insert({
      id,
      first_name: data.firstName,
      last_name: data.lastName,
      phone,
      email,
      city: data.city,
      matter_type: data.matterType,
      message: null,
      sms_consent: data.smsConsent,
      sms_consent_at: data.smsConsent ? new Date().toISOString() : null,
      source_page: data.sourcePage,
      suspected_spam: spam,
    });

    if (error) {
      console.error("consultation request could not be saved:", error.message);
      return { ok: false };
    }

    const sheetPromise = appendToGoogleSheet({
      id,
      firstName: data.firstName,
      lastName: data.lastName,
      phone,
      email,
      city: data.city,
      matterType: data.matterType,
      smsConsent: data.smsConsent,
      sourcePage: data.sourcePage,
      suspectedSpam: spam,
    }).then((sent) => {
      console.log("google sheet sync", JSON.stringify({ sent }));
    });

    // Suspected bots are stored for review but never emailed.
    const emailPromise = spam
      ? Promise.resolve()
      : notifyOwner(
          {
            subject: "New DUI consultation request",
            text: [
              `Name: ${data.firstName} ${data.lastName}`,
              `Phone: ${phone}`,
              `Email: ${email || "(Not provided)"}`,
              `City: ${data.city}`,
              `Matter type: ${data.matterType}`,
              `Text-message opt-in: ${data.smsConsent ? "Yes" : "No"}`,
            ].join("\n"),
            replyTo: email || undefined,
          },
          { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `consultation-${id}` },
        ).then((result) => {
          console.log("owner notification", JSON.stringify({ sent: result.sent }));
        });

    await Promise.allSettled([sheetPromise, emailPromise]);

    return { ok: true };
  });
