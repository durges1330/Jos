import { z } from "zod";

export const MATTER_TYPES = [
  "First DUI",
  "Second or Repeat DUI",
  "Felony DUI",
  "DMV Hearing / License Suspension",
  "DUI With Accident or Injury",
  "Breath or Blood Test Issue",
  "Other / Not Sure",
] as const;

/** Returns the 10-digit US number, or null when the input is not a valid US phone number. */
export function normalizePhone(value: string): string | null {
  const digits = value.replace(/\D/g, "");
  const ten = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
  return /^[2-9]\d{2}[2-9]\d{6}$/.test(ten) ? ten : null;
}

const namePattern = /^[\p{L}][\p{L}\s.'’-]*$/u;

export const consultationSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "Enter your first name.")
    .max(60, "First name must be 60 characters or fewer.")
    .regex(namePattern, "Use letters only."),
  lastName: z
    .string()
    .trim()
    .min(1, "Enter your last name.")
    .max(60, "Last name must be 60 characters or fewer.")
    .regex(namePattern, "Use letters only."),
  phone: z
    .string()
    .trim()
    .min(1, "Enter your phone number.")
    .max(30, "Enter a valid 10-digit phone number.")
    .refine((v) => normalizePhone(v) !== null, "Enter a valid 10-digit phone number."),
  email: z
    .string()
    .trim()
    .max(255, "Email must be 255 characters or fewer.")
    .refine((v) => v === "" || z.string().email().safeParse(v).success, "Enter a valid email address."),
  city: z
    .string()
    .trim()
    .min(1, "Enter your city.")
    .max(80, "City must be 80 characters or fewer.")
    .regex(namePattern, "Use letters only."),
  matterType: z
    .string()
    .refine((v) => (MATTER_TYPES as readonly string[]).includes(v), "Choose a matter type."),
  /** Optional marketing/SMS opt-in. Never required to submit. */
  smsConsent: z.boolean(),
});

export type ConsultationValues = z.infer<typeof consultationSchema>;

/** What the browser sends: the form values plus spam signals. */
export const consultationSubmissionSchema = consultationSchema.extend({
  /** Honeypot: people never see or fill this field. */
  website: z.string().max(300),
  /** Milliseconds between the form appearing and being sent. */
  elapsedMs: z.number().int().min(0).max(86_400_000 * 7),
  sourcePage: z.string().max(300),
});

export type ConsultationSubmission = z.infer<typeof consultationSubmissionSchema>;

export const MIN_HUMAN_FILL_MS = 2500;

export function looksLikeSpam(input: Pick<ConsultationSubmission, "website" | "elapsedMs">): boolean {
  return input.website.trim() !== "" || input.elapsedMs < MIN_HUMAN_FILL_MS;
}
