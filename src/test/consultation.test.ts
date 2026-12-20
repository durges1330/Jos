import { describe, expect, it } from "vitest";

import { consultationSchema, looksLikeSpam, normalizePhone } from "@/lib/consultation.schema";

const valid = {
  firstName: "Jordan",
  lastName: "O'Neil",
  phone: "(949) 555-0134",
  email: "jordan@example.com",
  city: "Santa Ana",
  matterType: "First DUI",
  smsConsent: false,
};

describe("consultation form rules", () => {
  it("accepts a request without email and without the SMS opt-in", () => {
    expect(consultationSchema.safeParse({ ...valid, email: "" }).success).toBe(true);
    expect(consultationSchema.safeParse({ ...valid, email: "   " }).success).toBe(true);
  });

  it("requires first name, last name, phone, city and matter type", () => {
    for (const key of ["firstName", "lastName", "phone", "city", "matterType"] as const) {
      expect(consultationSchema.safeParse({ ...valid, [key]: "" }).success).toBe(false);
    }
  });

  it("rejects invalid phone numbers and accepts common US formats", () => {
    expect(normalizePhone("949-555-0134")).toBe("9495550134");
    expect(normalizePhone("+1 (949) 555-0134")).toBe("9495550134");
    expect(normalizePhone("555-0134")).toBeNull();
    expect(normalizePhone("123-456-7890")).toBeNull();
    expect(consultationSchema.safeParse({ ...valid, phone: "12345" }).success).toBe(false);
  });

  it("rejects invalid email addresses", () => {
    expect(consultationSchema.safeParse({ ...valid, email: "jordan@" }).success).toBe(false);
  });

  it("flags a filled honeypot or an instant submission as spam", () => {
    expect(looksLikeSpam({ website: "http://spam.example", elapsedMs: 60_000 })).toBe(true);
    expect(looksLikeSpam({ website: "", elapsedMs: 300 })).toBe(true);
    expect(looksLikeSpam({ website: "", elapsedMs: 20_000 })).toBe(false);
  });
});
