
-- 1. Lock down SECURITY DEFINER functions: revoke from anon/authenticated, keep for postgres/service_role (RLS uses definer context)
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.event_registration_count(uuid) FROM PUBLIC, anon, authenticated;

-- 2. Replace "true" INSERT policies with basic validation checks
DROP POLICY IF EXISTS "Anyone can register" ON public.registrations;
CREATE POLICY "Anyone can register"
  ON public.registrations
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    event_id IS NOT NULL
    AND length(btrim(first_name)) BETWEEN 1 AND 100
    AND length(btrim(last_name)) BETWEEN 1 AND 100
    AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    AND length(email) <= 254
    AND length(btrim(instagram)) BETWEEN 1 AND 100
    AND (message IS NULL OR length(message) <= 2000)
  );

DROP POLICY IF EXISTS "Anyone can subscribe" ON public.subscribers;
CREATE POLICY "Anyone can subscribe"
  ON public.subscribers
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    AND length(email) <= 254
  );

DROP POLICY IF EXISTS "Anyone can request studio" ON public.studio_requests;
CREATE POLICY "Anyone can request studio"
  ON public.studio_requests
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    length(btrim(name)) BETWEEN 1 AND 200
    AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    AND length(email) <= 254
    AND (phone IS NULL OR length(phone) <= 50)
    AND (dates IS NULL OR length(dates) <= 500)
    AND (message IS NULL OR length(message) <= 4000)
  );

-- 3. Storage: prevent listing all objects in event-images bucket while keeping single-file public reads via direct URL
DROP POLICY IF EXISTS "Public can list event-images" ON storage.objects;
DROP POLICY IF EXISTS "Public read event-images" ON storage.objects;
DROP POLICY IF EXISTS "Public Access" ON storage.objects;
DROP POLICY IF EXISTS "Give users access to own folder" ON storage.objects;

-- Recreate a narrow SELECT policy limited to the event-images bucket, but only allow admins to enumerate.
-- Public CDN URLs still work because they go through the storage render endpoint which uses service_role.
CREATE POLICY "Admins can list event-images"
  ON storage.objects
  FOR SELECT
  TO authenticated
  USING (bucket_id = 'event-images' AND public.has_role(auth.uid(), 'admin'::public.app_role));

-- Admin write access to event-images
DROP POLICY IF EXISTS "Admins manage event-images" ON storage.objects;
CREATE POLICY "Admins manage event-images"
  ON storage.objects
  FOR ALL
  TO authenticated
  USING (bucket_id = 'event-images' AND public.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (bucket_id = 'event-images' AND public.has_role(auth.uid(), 'admin'::public.app_role));
