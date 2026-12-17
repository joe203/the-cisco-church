-- 038 — Bulletin "extra sections", added 2026-12-17.
--
-- When the secretary adds a section to the paper bulletin that isn't one of
-- the six regular ones (say, "Birthdays this month"), the PDF reader keeps it
-- here instead of dropping it: a jsonb array of { heading, body }, shown on
-- /bulletin as printed and editable in the staff editor.
-- Additive and idempotent. Grants and RLS on cisco_bulletins are table-level,
-- so anon still sees this column on published rows only, and the table is
-- already in the Realtime publication (028).

alter table cisco.cisco_bulletins
  add column if not exists extra_sections jsonb not null default '[]';
