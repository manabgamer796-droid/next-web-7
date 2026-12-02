CREATE TABLE public.project_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  business_name text,
  project_type text NOT NULL,
  requirements text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT INSERT ON public.project_enquiries TO anon;
GRANT ALL ON public.project_enquiries TO service_role;

ALTER TABLE public.project_enquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a valid project enquiry"
ON public.project_enquiries
FOR INSERT
TO anon
WITH CHECK (
  char_length(btrim(name)) BETWEEN 2 AND 100
  AND char_length(btrim(email)) BETWEEN 3 AND 255
  AND position('@' in email) > 1
  AND (business_name IS NULL OR char_length(business_name) <= 120)
  AND char_length(btrim(project_type)) BETWEEN 2 AND 80
  AND char_length(btrim(requirements)) BETWEEN 20 AND 3000
);