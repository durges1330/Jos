import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Controller, useForm } from "react-hook-form";

import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { site } from "@/config/site";
import { submitConsultation } from "@/lib/consultation.functions";
import { consultationSchema, MATTER_TYPES, type ConsultationValues } from "@/lib/consultation.schema";
import { track } from "@/lib/tracking";
import { cn } from "@/lib/utils";

import { PhoneLink } from "./Cta";

const FORM_NAME = "dui_consultation";

const inputClass =
  "h-12 w-full rounded-sm border border-input bg-background px-3.5 text-[0.95rem] text-foreground transition-colors placeholder:text-muted-foreground/70 hover:border-foreground/40 focus:border-primary focus:outline-hidden focus:ring-2 focus:ring-primary/25 aria-invalid:border-destructive aria-invalid:ring-destructive/20";

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-2 block text-[0.8rem] font-semibold text-foreground">
        {label}
        {optional ? <span className="ml-1.5 text-[0.7rem] font-normal text-muted-foreground">(optional)</span> : null}
      </label>
      {children}
      <p
        id={`${id}-error`}
        role={error ? "alert" : undefined}
        className={cn(
          "grid text-[0.76rem] text-destructive transition-[grid-template-rows,margin] duration-200",
          error ? "mt-1.5 grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <span className="overflow-hidden">{error}</span>
      </p>
    </div>
  );
}

export function ConsultationForm() {
  const uid = useId();
  const fid = (name: string) => `${uid}-${name}`;
  const shownAt = useRef(0);
  const started = useRef(false);
  const [website, setWebsite] = useState("");
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    shownAt.current = Date.now();
  }, []);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ConsultationValues>({
    resolver: zodResolver(consultationSchema),
    mode: "onTouched",
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      city: "",
      matterType: "",
      smsConsent: false,
    },
  });

  const send = useServerFn(submitConsultation);
  const mutation = useMutation({
    mutationFn: (values: ConsultationValues) =>
      send({
        data: {
          ...values,
          website,
          elapsedMs: Math.max(0, Date.now() - shownAt.current),
          sourcePage: window.location.pathname,
        },
      }),
    onSuccess: (result, values) => {
      if (!result.ok) {
        setFailed(true);
        track("form_submit_error", { form_name: FORM_NAME });
        return;
      }
      // The lead event fires only after the server confirms the request was saved.
      track("generate_lead", {
        form_name: FORM_NAME,
        matter_type: values.matterType,
        sms_opt_in: values.smsConsent,
      });
      setDone(true);
      reset();
    },
    onError: () => {
      setFailed(true);
      track("form_submit_error", { form_name: FORM_NAME });
    },
  });

  const onStart = () => {
    if (started.current) return;
    started.current = true;
    track("form_start", { form_name: FORM_NAME });
  };

  const onSubmit = handleSubmit(
    (values) => {
      if (mutation.isPending) return;
      setFailed(false);
      track("form_submit_attempt", { form_name: FORM_NAME });
      mutation.mutate(values);
    },
    (invalid) => track("form_validation_error", { form_name: FORM_NAME, fields: Object.keys(invalid) }),
  );

  const aria = (name: keyof ConsultationValues) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${fid(name)}-error` : undefined,
  });

  return (
    <div className="border-t-[3px] border-primary bg-card p-6 text-card-foreground shadow-card sm:p-8">
      <p className="eyebrow text-[0.6rem] text-teal-deep">A conversation. A clearer next step.</p>
      <h2 className="mt-4 text-[2rem] leading-tight sm:text-[2.2rem]">Request a Consultation</h2>

      {done ? (
        <div role="status" aria-live="polite" className="mt-6 border-l-[3px] border-primary bg-mint p-6">
          <CircleCheck aria-hidden className="size-7 text-teal-deep" strokeWidth={1.5} />
          <h3 className="mt-4 text-2xl">Your request has been received.</h3>
          <p className="mt-3 text-[0.92rem] leading-7 text-muted-foreground">
            Thank you. A member of our team will use the contact details you provided to follow up. A request is not a
            confirmed appointment and does not protect a legal deadline, including a DMV hearing deadline.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <PhoneLink location="form_success">Call {site.phone.display}</PhoneLink>
            <button
              type="button"
              onClick={() => {
                shownAt.current = Date.now();
                setDone(false);
              }}
              className="border-b border-teal-deep pb-1 text-[0.82rem] font-semibold text-teal-deep hover:text-foreground"
            >
              Send another request
            </button>
          </div>
        </div>
      ) : (
        <form noValidate onSubmit={onSubmit} onFocus={onStart} className="mt-4">
          <p className="text-[0.92rem] leading-7 text-muted-foreground">
            Tell us how to reach you. Our team can help you take the next step.
          </p>
          <p className="mt-3 text-[0.72rem] text-muted-foreground">
            All fields required except email and SMS opt-in.
          </p>

          <div className="mt-6 grid gap-x-4 gap-y-5 sm:grid-cols-2">
            <Field id={fid("firstName")} label="First Name" error={errors.firstName?.message}>
              <input
                id={fid("firstName")}
                type="text"
                autoComplete="given-name"
                maxLength={60}
                className={inputClass}
                {...aria("firstName")}
                {...register("firstName")}
              />
            </Field>
            <Field id={fid("lastName")} label="Last Name" error={errors.lastName?.message}>
              <input
                id={fid("lastName")}
                type="text"
                autoComplete="family-name"
                maxLength={60}
                className={inputClass}
                {...aria("lastName")}
                {...register("lastName")}
              />
            </Field>
            <Field id={fid("phone")} label="Phone Number" error={errors.phone?.message}>
              <input
                id={fid("phone")}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                maxLength={30}
                className={inputClass}
                {...aria("phone")}
                {...register("phone")}
              />
            </Field>
            <Field id={fid("email")} label="Email Address" optional error={errors.email?.message}>
              <input
                id={fid("email")}
                type="email"
                inputMode="email"
                autoComplete="email"
                maxLength={255}
                className={inputClass}
                {...aria("email")}
                {...register("email")}
              />
            </Field>
            <Field id={fid("city")} label="City" error={errors.city?.message}>
              <input
                id={fid("city")}
                type="text"
                autoComplete="address-level2"
                maxLength={80}
                className={inputClass}
                {...aria("city")}
                {...register("city")}
              />
            </Field>
            <Field id={fid("matterType")} label="DUI Matter Type" error={errors.matterType?.message}>
              <Controller
                control={control}
                name="matterType"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger
                      id={fid("matterType")}
                      onBlur={field.onBlur}
                      {...aria("matterType")}
                      className="h-12 rounded-sm border-input bg-background px-3.5 text-[0.95rem] shadow-none hover:border-foreground/40 focus:border-primary focus:ring-2 focus:ring-primary/25 data-[size=default]:h-12 aria-invalid:border-destructive"
                    >
                      <SelectValue placeholder="Select one" />
                    </SelectTrigger>
                    <SelectContent className="rounded-sm">
                      {MATTER_TYPES.map((type) => (
                        <SelectItem key={type} value={type} className="py-2.5 text-[0.92rem]">
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </Field>
          </div>

          {/* Honeypot: hidden from people and assistive technology; bots tend to fill it. */}
          <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor={fid("website")}>Company website</label>
            <input
              id={fid("website")}
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
          </div>

          <div className="mt-6 border-t border-border pt-6">
            <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3.5">
              <Controller
                control={control}
                name="smsConsent"
                render={({ field }) => (
                  <Checkbox
                    id={fid("smsConsent")}
                    checked={field.value}
                    onCheckedChange={(value) => field.onChange(value === true)}
                    aria-describedby={`${fid("smsConsent")}-note`}
                    className="mt-1 size-[1.15rem] rounded-xs border-foreground/50 shadow-none"
                  />
                )}
              />
              <div>
                <label htmlFor={fid("smsConsent")} className="block cursor-pointer text-[0.76rem] leading-[1.7] text-foreground/90">
                  By checking this box, you agree to receive SMS customer-care messages from {site.firmName}, including
                  follow-up on your consultation request, appointment scheduling and confirmations, reminders, and
                  service-related communications. Message frequency may vary. Message and data rates may apply. Reply
                  STOP to opt out. Reply HELP for help. Consent is not a condition of purchase. Your mobile information
                  will not be sold or shared with third parties for promotional or marketing purposes.
                </label>
                <p className="mt-3 flex items-center gap-3 text-[0.78rem]">
                  <Link to="/privacy-policy" className="border-b border-teal-deep text-teal-deep hover:text-foreground">
                    Privacy Policy
                  </Link>
                  <span aria-hidden className="h-3.5 w-px bg-foreground/50" />
                  <Link
                    to="/terms-and-conditions"
                    className="border-b border-teal-deep text-teal-deep hover:text-foreground"
                  >
                    Terms &amp; Conditions
                  </Link>
                </p>
                <p id={`${fid("smsConsent")}-note`} className="mt-3 text-[0.72rem] text-muted-foreground">
                  Optional. You can submit this form without opting in to text messages. We will not send marketing
                  texts based on this box.
                </p>
              </div>
            </div>
          </div>

          {failed ? (
            <div
              role="alert"
              className="mt-5 flex gap-3 border-l-[3px] border-destructive bg-destructive/5 p-4 text-[0.84rem] leading-6 text-foreground"
            >
              <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-destructive" />
              <p>
                We couldn’t send your request. Please try again, or call us at{" "}
                <PhoneLink location="form_error" variant="text" icon={false} className="pb-0 text-[0.84rem]" />.
              </p>
            </div>
          ) : null}

          <button
            type="submit"
            disabled={mutation.isPending}
            className="group mt-6 inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2.5 rounded-sm bg-primary px-6 text-[0.95rem] font-semibold text-primary-foreground transition-all duration-200 hover:bg-teal-bright disabled:cursor-wait disabled:opacity-70"
          >
            {mutation.isPending ? (
              <>
                <LoaderCircle aria-hidden className="size-4 animate-spin" />
                Sending your request…
              </>
            ) : (
              <>
                Request My Free Consultation
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>

          <p className="mt-5 text-[0.76rem] leading-6 text-foreground/85">
            Submitting this form does not create an attorney-client relationship.
          </p>
          <p className="mt-2 text-[0.7rem] leading-[1.7] text-muted-foreground">
            Requests do not confirm an appointment or guarantee representation.{" "}
            <Link to="/privacy-policy" className="underline underline-offset-2 hover:text-foreground">
              How this page handles your information
            </Link>
            .
          </p>
        </form>
      )}
    </div>
  );
}
