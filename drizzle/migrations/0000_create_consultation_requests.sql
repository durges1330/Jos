CREATE TABLE public.consultation_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  phone text NOT NULL,
  email text NOT NULL,
  city text NOT NULL,
  matter_type text NOT NULL,
  message text,
  sms_consent boolean NOT NULL DEFAULT false,
  sms_consent_at timestamptz,
  source_page text,
  suspected_spam boolean NOT NULL DEFAULT false
);
CREATE INDEX consultation_requests_created_at_idx ON public.consultation_requests (created_at DESC);
GRANT ALL ON public.consultation_requests TO service_role;
ALTER TABLE public.consultation_requests ENABLE ROW LEVEL SECURITY;