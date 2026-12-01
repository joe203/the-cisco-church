-- 036_assistant.sql — questions asked of the church assistant (/ask)
-- Idempotent. Apply with:
--   docker exec -i supabase-db psql -U supabase_admin -d postgres < 036_assistant.sql
--
-- One row per question, so the church can see what people are looking for and
-- decide what to make easier to find. No name, email, IP address or anything
-- else about the person is kept — only the question and what the assistant said.
-- Service-role only: RLS is on with no policies, so no browser can read it —
-- /api/assistant writes, /staff/questions (admins) reads.

begin;

create table if not exists cisco.cisco_assistant_questions (
  id            uuid primary key default gen_random_uuid(),
  question      text not null,
  -- what the assistant said ('' when it couldn't answer)
  answer        text not null default '',
  -- sermons it pointed to, most relevant first
  sermon_slugs  text[] not null default '{}',
  excerpt_count smallint not null default 0,
  -- 'answered' | 'unavailable' | 'refused'
  outcome       text not null default 'answered',
  -- true when it followed an earlier question on the same visit
  follow_up     boolean not null default false,
  -- the page the visitor came from (path only), model, timing
  metadata      jsonb not null default '{}',
  created_at    timestamptz not null default now()
);

create index if not exists cisco_assistant_questions_created_idx
  on cisco.cisco_assistant_questions (created_at desc);

alter table cisco.cisco_assistant_questions enable row level security;
revoke all on cisco.cisco_assistant_questions from anon, authenticated;
grant all on cisco.cisco_assistant_questions to service_role;

commit;
