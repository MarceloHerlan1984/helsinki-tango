
-- Status enum + column
DO $$ BEGIN
  CREATE TYPE public.registration_status AS ENUM ('pending','confirmed','cancelled');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

ALTER TABLE public.registrations
  ADD COLUMN IF NOT EXISTS status public.registration_status NOT NULL DEFAULT 'pending';

-- FK registrations.event_id -> events.id (cascade on delete)
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'registrations_event_id_fkey'
  ) THEN
    ALTER TABLE public.registrations
      ADD CONSTRAINT registrations_event_id_fkey
      FOREIGN KEY (event_id) REFERENCES public.events(id) ON DELETE CASCADE;
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS registrations_event_id_idx ON public.registrations(event_id);
CREATE INDEX IF NOT EXISTS registrations_created_at_idx ON public.registrations(created_at DESC);

-- Admin UPDATE policy for registrations (for status changes)
DROP POLICY IF EXISTS "Admins can update registrations" ON public.registrations;
CREATE POLICY "Admins can update registrations"
  ON public.registrations FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Admin DELETE policy for studio_requests
DROP POLICY IF EXISTS "Admins can delete studio requests" ON public.studio_requests;
CREATE POLICY "Admins can delete studio requests"
  ON public.studio_requests FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Admin DELETE policy for subscribers
DROP POLICY IF EXISTS "Admins can delete subscribers" ON public.subscribers;
CREATE POLICY "Admins can delete subscribers"
  ON public.subscribers FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));
