
CREATE POLICY "Public can view event images" ON storage.objects
  FOR SELECT
  USING (bucket_id = 'event-images');
