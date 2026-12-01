-- 037_slides_outline_private.sql — Joe's preaching outlines stop being public.
-- Idempotent. Apply AFTER the code that no longer asks for outline_html as the
-- public is deployed (lib/data.ts getDeck); otherwise slide reads fall back to
-- the bundled copy until it is.
--   docker exec -i supabase-db psql -U supabase_admin -d postgres < 037_slides_outline_private.sql
--
-- cisco_slides.outline_html is the full pulpit outline. Joe (2026-12-01): never
-- hand out the full outline or transcript — short quotes only. Until now anon
-- could select it (031's column grant). From here the public can read only the
-- slide itself; the outline reaches the presenter through the PRESENTER_KEY-gated
-- state route, and the church assistant through the service role.

begin;

-- Revoking the table privilege also drops every column grant on it.
revoke select on cisco.cisco_slides from anon, authenticated;
grant select (id, deck_id, position, html, bg)
  on cisco.cisco_slides to anon, authenticated;

notify pgrst, 'reload schema';

commit;
