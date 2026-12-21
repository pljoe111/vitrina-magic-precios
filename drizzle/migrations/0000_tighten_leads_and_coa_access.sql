DROP POLICY IF EXISTS "Authenticated users can read leads" ON public.leads;

DROP POLICY IF EXISTS "Anyone can submit a lead" ON public.leads;
CREATE POLICY "Anyone can submit a valid lead"
ON public.leads
FOR INSERT
TO anon
WITH CHECK (
  consent = true
  AND char_length(btrim(full_name)) BETWEEN 2 AND 100
  AND char_length(email) <= 255
  AND email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(phone) BETWEEN 7 AND 30
  AND (whatsapp IS NULL OR char_length(whatsapp) <= 30)
  AND char_length(city) <= 100
  AND char_length(country) <= 100
  AND char_length(profession) <= 100
  AND (specialty IS NULL OR char_length(specialty) <= 100)
  AND char_length(practice_type) <= 100
  AND (clinic_name IS NULL OR char_length(clinic_name) <= 150)
  AND char_length(role) <= 100
  AND char_length(patients_per_month) <= 100
  AND char_length(main_intent) <= 500
  AND coalesce(array_length(interests, 1), 0) <= 30
  AND lead_score BETWEEN 0 AND 20
  AND lead_classification IN ('CALIENTE', 'TIBIO', 'FRIO')
);

DROP POLICY IF EXISTS "Public read coa-pdfs" ON storage.objects;