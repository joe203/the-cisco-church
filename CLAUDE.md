# CLAUDE.md — TheCiscoChurch.org
# Built for: Joe | FiveSixteen.ai
# Version: 3.0 — Authoritative. Supersedes BUILD_PROMPT.md and KICKOFF.md where they differ.

---

## Always Do First
- **Read `CURRENT_STATUS.md`** — live-site state, direction, and gotchas. It is
  updated at the end of each working session and is more current than this file.
- **Invoke the `frontend-design` skill** before writing any frontend code, every session, no exceptions.
- **Invoke the `fivesixteen-supabase-tenancy` skill** before writing any database code, migration, or RLS policy.
- **Read `lib/site.ts`** before touching any page. Church details live there.
- **Re-read the Scope Fence below** before adding anything. This site's biggest risk is scope creep.

## How Decisions Work (changed 2026-08-14)
Joe does **not** want a proposal-and-approval cycle for normal design and
engineering decisions. Make reasonable professional choices (layout, spacing,
copy, component structure, motion, architecture) and build. He reacts to the
working site. Stop and ask only when a decision genuinely needs information
only he has, or when a wrong assumption would create a significant problem
(e.g. anything touching the shared Supabase instance destructively).

Missing content never blocks development — use obvious, well-structured
placeholders, mark them `TODO` in `lib/site.ts`, and keep a running list for Joe.

---

## What This Site Is

The **permanent**, weekly-improving site for the **Cisco Church of Christ** in Cisco, Texas, where
Joe is the church's minister (he began in an interim role; don't call him interim, and don't mention full-time vs part-time). Its jobs, in order:

1. Make a first-time visitor feel *these are real people and I could walk in on
   Sunday.* The homepage leads with **the congregation, not the sermon**.
2. Tell a visitor when and where the church meets.
3. Host sermons — each gets a full page with slides, reflection guide, watch/
   listen links, and speaker bio. Sermon cards on the homepage and archive.
4. **Serve live HTML sermon slides** that follow the presenter in real time.

When Joe calls this site "temporary" he means individual pages and ideas change
quickly, NOT that the site will be replaced. Never lower the quality bar on that
basis. Everything it does, it should do well; everything else it should not do
at all.

**Priorities: Simple. Warm. Useful. Fast. Easy to maintain. Easy for a visitor
to understand.** No complexity for its own sake — clever ideas (e.g. a live
slide takeover on the homepage) are deferred unless they solve a v1 problem.

**Always current — the standard (Joe, 2026-11-06):** at least as good as his
Meteor apps. A visitor must never see old content or need to refresh. Do not add
static pages or `revalidate` where this can be avoided.
- `app/(site)/layout.tsx` and `app/together/layout.tsx` are `force-dynamic`, so
  pages are built per visit and sent `no-store`. New pages under them inherit it.
- `StayCurrent` (`components/sections/`) keeps an open page current: returning to
  the tab refreshes it; every 2 min `/api/site-version` is checked for a new
  release (reload, unless the visitor is typing, in a dialog/form, or playing
  sound) or a new day (refresh). `BUILD_STAMP` is set per build in `next.config.ts`.
- `BulletinLive` updates open `/bulletin` pages over Supabase Realtime (migration
  028, applied). RLS keeps drafts from reaching the public; verified.
- Reads give up after 3s and skip the database for 30s (`lib/supabase/anon.ts`),
  so an outage falls back to seed data instead of hanging pages.
- **Sermons come from the database** (since 2026-11-09, migrations 031–032).
  `lib/seed.ts` stays the source you edit; `node scripts/sync-sermons.mjs`
  pushes it to the database and checks every field, and `LiveRefresh` updates
  open pages within ~1s. New files in `public/` (PDFs, slide images) still need
  a deploy, so sync AFTER deploying them. Events and announcements are still
  in code (deploy to change).
- **Held until Sunday** (Joe, 2026-11-20): a lesson's slides, points, and handouts
  appear only once its `sermon_date` begins in Cisco (`isReleased` in `lib/series.ts`).
  Before that: title slide, hook, teaser, key verse. Keep points short.

---

## Scope Fence (Hard Boundary)

**In scope — v1:**
- Homepage (hero → service times/location → welcome → recent sermons → footer)
- Sermon archive (`/sermons`) + individual sermon pages (`/sermons/[slug]`)
- Downloadable materials per sermon (guide, PDF, podcast/YouTube links)
- **Live HTML slide decks** — presenter view, viewer view, realtime sync
- Service times, address, map link, contact
- **Weekly bulletin** (`/bulletin`) + a **staff-only editor** (`/staff`) so the
  minister and secretary maintain it — added 2026-10-01 at Joe's request.
  This is a deliberate, narrow exception to the two bans below; it does not
  reopen them. See "Bulletin + staff area".
- **Downloads** (`/downloads`) — sermon-first dashboard of printable handouts,
  added 2026-10-05 at Joe's request. Each lesson shows whichever pieces exist:
  reflection guide (hand-made PDF), **recap**, **sermon handout** (internal piece key: `outline`) (skeletal outline
  with lined space), and **quotes** (internal key: `nuggets`; "gold nuggets" is Joe's private term — never on the site) (a few bold standout lines — keep to
  ~3). PDFs only, no video (video gets its own page later; the two cross-link).
  Recap/notes/nuggets are generated from sermon data (`points`, `nuggets` in
  `lib/seed.ts` + migration 010): print layouts at `/downloads/[slug]/[piece]`,
  saved to `public/downloads/<slug>/` by `node scripts/build-handouts.mjs <slug>`
  (needs `npm run dev`). A piece is listed only if its PDF exists. Weekly
  routine: Joe finalizes the outline by Thursday → update the sermon in seed →
  build PDFs → commit + deploy Friday.

- **Events** (`/events`) — added 2026-10-24 at Joe's request: "ticket stub" cards
  grouped Coming up / Once a month / Every week (`lib/events.ts`; dated items
  drop off by themselves; next First Sunday is computed). Not a calendar.
- **Announcements** (`/announcements`) — the Sunday screen slides to read at one's
  own pace (`lib/announcements/<date>.json`, `scripts/build-announcements.mjs`);
  the newest week is `/announcements`, the three before it live at
  `/announcements/<date>` (prayer slide marked `currentOnly` drops off them).

- **Members-only "where we're headed" page** (`/together`, added 2026-10-28 at
  Joe's request): unlisted, noindex, behind an email-or-cell sign-in against a
  member list; its own layout/footer (`app/together/`) carries the new schedule.
  One narrow form lives there (`/api/together/ideas`: a member's story + ideas,
  emailed to admins + the office, nothing stored). Not a general forms system.

- **Members' meeting prep** (`/together/meeting`, added 2026-11-26 at Joe's request): read-only
  page behind the /together sign-in that prepares members for the vision meeting. Content in
  `lib/together/meeting.ts`. No new forms.

- **Song-slide review** (`/songs`, added 2026-11-28 at Joe's request): unlisted, noindex
  page for the song leader to check the week's song slides — the SAME link every week, one set
  at a time, no archive. A running order (songs + verses, tap to jump) and every slide
  full-width with a big number; he texts Joe the number of anything wrong. No form. Built from
  the church-slides "print all" PDF: `node scripts/build-song-slides.mjs <pdf> <Sunday YYYY-MM-DD>`
  replaces `public/songs/` → commit + deploy.

- **Church directory update form** (`/directory`, added 2026-10-28 at Joe's
  request): public, unlisted (noindex, not in nav/sitemap), shared with members by
  hand. ONE purpose-built form — not a general forms system. `POST /api/directory`
  saves to `cisco_directory_submissions` (migration 023, service-role only — the
  base for the future online directory) and emails the office
  (`site.email` + admins, Reply-To = the family's first email). Abuse brake in
  `lib/directory/guard.ts`: per-IP limit, honeypot, and a global trip (40 attempts
  in 10 min) that pauses the form for 1 hour and texts the operator once.

- **"How's it going?" member feedback** (`/together/feedback`, added 2026-11-12 at
  Joe's request): members on the `cisco_together_members` list sign in with an
  **emailed link** (`lib/feedback/access.ts`: signed 24-hour link, signed
  180-day `cisco_feedback` cookie, nothing stored; it also sets the /together
  cookie). The plain /together email-or-cell entry does NOT open it. Members
  with no email on file use "Ask to be added". Every response has a name. Four steps: (1) "A little about you" (never "where you're coming
  from" — Joe: it feels like exposing yourself) — read the vision? (button opens
  /together in a new tab), each core value (All in…Not really), stance on change,
  a 1–10 tradition scale (keep to traditional Church of Christ ways ↔ try new
  ideas), growth, age range, tenure, attendance — so feedback is read in context; (2) changes
  already made, Better/Same/Too soon + optional note each, what you've seen
  (required), keep doing; (3) ideas not yet started, Let's try it…Rather not. Every
  tap question is required and opens in order (later ones dimmed + inert until
  their turn) — Joe: no skipping (`TRIES` in `lib/feedback/schema.ts` — Joe's list);
  (4) private concern that requires a suggestion + share consent. Saved to
  `cisco_feedback` (migration 034, service-role only) + emailed to admins ONLY;
  "about you" answers are real columns so results can be sliced; read at
  `/staff/feedback` (admins: filter by age/tradition/stance/tenure/attendance,
  "Compare groups" table, CSV download at `/api/staff/feedback/export`). Core values live in
  `lib/together/values.ts` (shared with /together). ONE form — not a survey system.

- **Church assistant** (`/ask`, added 2026-12-01 at Joe's request — replaces the
  deferred "Ask About This Lesson" idea): public, in the main nav. ONE question
  box that answers from church details (`lib/site.ts`, `lib/events.ts`) and the
  sermons (`lib/assistant/knowledge.ts` rebuilds this from the live data at most
  once a minute). What each sermon has (video, slides, handouts) is computed in
  code, never guessed. Unreleased lessons give only title/teaser. Joe's preaching
  notes (`outline_html`) are a source for SHORT excerpts only (Joe: never hand out
  the full outline/transcript — it can be misused): every excerpt is checked word
  for word and capped at 45 words, and an answer that copies 22+ words in a row
  from the notes is replaced (`lib/assistant/answer.ts`). Model `claude-opus-5-5`,
  effort low, prompt-cached. **Keep AI use low** (Joe, 2026-12-01): the page opens
  with "We're here to help" + quick-answer buttons (`lib/assistant/ready.ts`) built
  from site data with NO model call, shown instantly; a short typed question that
  means one of them (address, phone…) gets the same answer; a repeated first
  question reuses its answer for 30 min. Only the rest reach the model. Every question is saved WITHOUT anything about who
  asked to `cisco_assistant_questions` (migration 036, service-role only); admins
  read them at `/staff/questions`. Abuse brake: 20/10 min + 80/day per IP, global
  pause after 120 in 10 min (`lib/assistant/guard.ts`). Not a chat widget, no
  floating bubble, no general Bible Q&A or counseling — it points to Joe.
  Each answer carries a `need` (belief/study/prayer/pastoral/practical/crisis)
  that picks the "talk with someone" card; belief questions are answered only
  from site material (never general doctrine) and collected at
  `/staff/questions?show=belief` so Joe can make short videos on them.
  `/ask?about=<slug>` = questions about one sermon (opened from /watch);
  `/ask?q=<topic>` opens a quick answer (the homepage "We're here to help" band,
  `components/sections/HelpBand.tsx`, right after the service band).

- **Watch** (`/watch`, added 2026-12-02 at Joe's request; in the main nav): only
  sermons that really have video, newest first — nobody hunts or finds a missing
  video. Each invites "Ask about it" (→ /ask?about=). Sermon cards on /sermons
  show Video / Handouts tags.

- **Lesson handout pages** (`/gift01`, added 2026-12-04 at Joe's request): a printed sermon
  handouts laid out as a page to read online, Joe's wording unchanged; tabs switch between
  the three handouts (`?part=habits`, `?part=share`). List each such page in
  `onlineHandouts` (`lib/downloads.ts`) — the sermon page AND the church assistant
  pick it up from there. Part 3 is ONE form ("We want to hear
  from you") emailed to admins, nothing stored — not a forms system.

- **Elders and leadership areas** (`/elders`, `/leadership`, added 2026-12-28 at Joe's request): private, unlisted, noindex lists of
  documents, each area behind its OWN shared password (`ELDERS_PASSWORD`, `LEADERSHIP_PASSWORD`, server only; capitals and
  spaces ignored; 10 wrong tries per 10 min per IP; changing it signs that area out; `lib/private/`).
  Documents are Markdown files `YYYY-MM-DD-name.md` (first line = title, wording shown exactly) in
  `private/elders/` (elders only), `private/leadership/` (leaders only) or `private/shared/` (both). **Treat the GitHub repo as public (check before relying on it): `private/` and `docs/elders/` are git-ignored. Never commit
  their contents or name them in tracked files.** Copy documents to the droplet by hand
  (`/root/the-cisco-church/private/`, mounted read-only); a new one appears without a deploy.
  A longer document is a FOLDER `YYYY-MM-DD-name/` with `summary.md` (the short version people land on; a `Draft: …` line
  under the title marks it a draft), `full.md` (each `## ` heading becomes its own page) and `charts.json`. Markers:
  `[[chart:name]]`, `[[more:section-slug|Link text]]` (also `/other-document` or an https address), `{band}` after a summary heading (`components/private/Guide.tsx`).
  A `Layout: overview` line in `summary.md` sets its sections side by side (bullets + a "Read more" link each); chart type `year` shows the seasons, `cards` sets choices side by side. An `About: …` line is the description on the list page.
  Joe (2026-12-31): keep these pages compact: 18px text, wide layout, short bullets, a list of sections beside each section page.
  Wording and chart changes are just a copy to the droplet, no deploy.
  `private/groups.json` puts the list under headings, in order (`[{title, intro, items:[slug]}]`); a heading with nothing in
  that area is hidden, unnamed items fall under "Also here". Same document for both areas = `private/shared/`, one copy.
  Never add this material to the assistant, menu, sitemap, or `public/`.

**Explicitly out of scope — do not build, do not suggest:**
- About / staff / leadership / ministries / calendar pages (an **events page**
  is now in scope — see below — but never a calendar)
- Giving/donations
- Public user accounts or signup (staff are added by an admin — there is no signup)
- CMS or general-purpose admin panel (the bulletin editor edits the bulletin only)
- Newsletter signup, contact forms, chat widgets (the `/ask` church assistant is
  the one exception — a page, not a widget)
- SMS notify-me box (exists on Joe's hand-built pages; deferred)

If a request seems to need one of these, **stop and ask Joe**.

---

## Routes

```
/                        homepage
/sermons                 archive, newest first
/sermons/[slug]          full sermon page
/slides/[deck]           live slide viewer (follows presenter; self-paced when not live)
/slides/[deck]/controls  presenter controls (PRESENTER_KEY gated)
/api/deck/[deck]/state   POST — presenter writes, server-side only
/downloads               printable handouts dashboard (guides, notes, verses, quotes)
/watch                   every sermon that has video, newest first
/ask                     church assistant (?about=<slug>, ?q=<quick-answer id>)
/bulletin                this week's bulletin (newest published, live the moment it's published; never dated past the upcoming Sunday)
/bulletin/[date]         a past bulletin;  /bulletin/archive  the list
/staff                   dashboard (staff only) — also /staff/login, /staff/people (admin)
/staff/bulletin/[date]   the editor (+ /preview of the draft)
/auth/confirm            magic-link target;  /auth/signout  POST
/api/staff/*             all staff writes (login, bulletins, publish, people)
```

## Homepage section order (revised 2026-10-05 at Joe's request)

1. **Hero** — energy-forward headline over Joe's video (see CURRENT_STATUS).
2. **Service times + location** — day, time, street address, map link.
3. **Sermon spotlight** (redesigned 2026-11-17 at Joe's request) — ONE lesson,
   led by its **`hook`** (the question the lesson answers, huge) and a SHORT
   `teaser` (one sentence, italic) — Joe wants the homepage brief, not the
   whole bulletin article. Title slide as a small tilted snapshot; a deep-teal
   card with title, preacher, Read / Watch / All sermons, and the key verse;
   then the series as a numbered track. No hook = the title is the headline.
   Each week write the hook + one-line teaser from Joe's bulletin article. It is the next upcoming
   sermon, nearest first (`getSermonSpotlight()` in `lib/data.ts`; `is_featured`
   is no longer used). **A preached lesson leaves the homepage by itself at 2 PM
   that Sunday** (Joe, 2026-12-29; `isAhead` in `lib/series.ts`): if no next lesson
   is posted, the whole section is gone and the hero link reads "Past sermons". The archive lives at `/sermons`.
   "This Sunday" appears only when a lesson really is on the coming Sunday
   (`comingSunday()` in `lib/series.ts`). A guest speaker (`guestSundays` in
   `lib/site.ts`) gets a small card above the lesson that week; the assistant knows too.
4. **Welcome / What to Expect** — what a Sunday morning here is actually like.
5. **Footer** — address, times, contact, copyright.

## Sermon page order (mirrors Joe's hand-built pages)

1. Slide deck viewer (self-paced) full-width at top — falls back to artwork if no deck
2. Title band on light: eyebrow → title in display serif → italic thesis
3. Key scripture on dark: passage large in italic serif, reference in gold
4. Numbered points (content-driven, design for 3–6)
5. About this lesson — prose paragraph
6. Resources — Listen / Preview / Download / Watch; omit any card with a null URL
7. Meet the speaker — photo, name, role tags, bio
8. Back to all sermons

---

## Database — Supabase

### Connection
- **URL:** `https://supabase.concan.church` (self-hosted, **shared instance**)
- `lib/supabase/client.ts` — browser client, **anon key only**, read-only in practice
- `lib/supabase/server.ts` — server client, **service role key**, only inside
  Route Handlers, never imported into a Client Component

### Environment
```
NEXT_PUBLIC_SUPABASE_URL=https://supabase.concan.church
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...     # server only, never NEXT_PUBLIC_
PRESENTER_KEY=...                 # shared secret gating presenter control
```
Ship `.env.example` with placeholders. Never commit `.env`.

### Shared-instance rules
- **Prefix every table `cisco_`.** No exceptions.
- **RLS on every table, always.**
- Do not modify, query, or migrate any table that is not `cisco_`-prefixed.
- Migrations are numbered SQL files in `supabase/migrations/`, applied on the
  droplet via `docker exec -i supabase-db psql -U supabase_admin -d postgres`.
  Dashboard-only changes don't exist.

### Schema (sermons are database-driven; church details are not)

```
cisco_speakers       slug, name, photo_url, tags[], bio
cisco_sermons        slug, title, thesis, scripture_ref, scripture_text,
                     sermon_date, artwork_url, summary, youtube_url,
                     podcast_url, guide_url, pdf_url, speaker_id, is_featured,
                     series_id, lesson_number, teaser, nuggets[], guide_questions[]
cisco_series         slug, title, scripture_ref, tagline, artwork_url   (added 2026-10-05)
cisco_sermon_points  sermon_id, position, title, label, body
cisco_decks          slug, title, sermon_id, metadata->backgrounds
cisco_slides         deck_id, position, html, outline_html, bg,
                     notes                            ← notes never reach anon
cisco_deck_state     deck_id, current_slide, is_live, is_blank ← realtime row
```

The homepage features `is_featured`, falling back to the newest `sermon_date`.
Never hardcode which sermon is featured. Adding a sermon = inserting rows —
nothing in the code changes.

### RLS + security model
- Public **SELECT** for anon on all `cisco_` tables, **except**
  `cisco_slides.notes` and `cisco_slides.outline_html` (Joe's full preaching
  outline — migration 037; column-level grant excludes both — clients must select
  explicit columns, never `*`, on `cisco_slides`). The presenter gets both only
  from the PRESENTER_KEY-gated state route; public decks (`getDeck`) carry
  `outline_html: null`.
- **No anon INSERT/UPDATE/DELETE anywhere.** All writes go through Route
  Handlers using the service role key, gated by `PRESENTER_KEY`.
- The browser can only read; advancing a slide is a server call that proves it
  knows the presenter secret.

### Realtime
Viewer subscribes to `postgres_changes` on `cisco_deck_state` filtered to its
deck. On self-hosted the table must be in the publication:

```sql
alter publication supabase_realtime add table cisco_deck_state;
alter table cisco_deck_state replica identity full;
```

Verify realtime actually fires before declaring sync done. Viewers also poll
every 5s as a fallback — a dropped socket during a live service must never
strand a projected screen.

### Local fallback
When Supabase env vars are absent or a query fails, the data layer
(`lib/data.ts`) falls back to bundled seed data (`lib/seed.ts`) that mirrors
the seed migration. The site must never render empty because the database is
unreachable.

---

## Bulletin + staff area (added 2026-10-01)

**Public:** `/bulletin` is built to be used, not just read — order of service
first (Sunday morning), then the week's announcements, minister's article,
prayer list, standing times/contact. Print stylesheet included (`print:`
variants), so it can still produce paper while the congregation transitions.
Design signature: the dotted-leader run sheet and the big date stamp; reuses
the Texas-morning tokens. Standing details (weekly meetings, preacher/elders/
secretary) live in `lib/site.ts` — only the six weekly pieces are editable (incl. "Good news" = praise reports, column `praise`, migration 033, applied 2026-11-11; secretary can edit it; does not carry over to the next week). **Other sections** (column `extra_sections`, migration 038, applied 2026-12-17, Joe's request): anything the secretary adds to the paper beyond the regular sections ("Birthdays this month") is kept by the PDF reader as {heading, body}, shown on /bulletin as printed after "This week", editable/removable in the editor (both roles), and named in the "draft ready" email ("New this week" vs the Sunday before). Never needs its own approval — the paper is already approved; it starts blank each week.

**Data:** `cisco_bulletins` (one row per Sunday; order_of_service,
announcements, prayer_groups, praise, article, series as validated jsonb — see
`lib/bulletin/schema.ts`) and `cisco_staff` (who may sign in + role).
Migration `007_bulletin.sql` is self-contained and **already applied** on the
droplet; `001–006` are still not applied. Anon can SELECT only
`status='published'` rows; drafts and the staff roster are service-role only.
Seed fallback: `lib/bulletin/seed.ts` (the Oct 4, 2026 printed bulletin).

**Auth — email magic link, no passwords, no signup.**
- Shared-instance rule: GoTrue's users table is shared with other apps, so
  *signing in proves nothing* — access = a row in `cisco_staff`
  (`getStaff()` in `lib/supabase/auth.ts`). `/api/staff/login` only emails
  people already in `cisco_staff` and gives the same answer either way.
- Flow: `/staff/login` → `/api/staff/login` → shared **auth-mailer** hook
  (`/root/apps/auth-mailer`, `cisco` entry in `apps.mjs`, sends from
  `no-reply@theciscochurch.org` — Cisco's OWN Mailgun domain. Never borrow
  another church's domain: Concan, Stockdale etc. are separate churches) → `/auth/confirm?token_hash…` → session cookie
  (`@supabase/ssr`, refreshed by `proxy.ts`).
- Roles (`ROLE_SECTIONS` in `lib/bulletin/schema.ts` — the one place to change
  who edits what): **admin** = everything + `/staff/people`; **secretary** =
  order of service, announcements, prayer list. Enforced server-side on every
  write, not just hidden in the UI.
- **Upload-a-PDF import** (`/staff` → "Upload the finished paper bulletin"):
  the secretary exports her finished bulletin to PDF and uploads it;
  `lib/bulletin/import.ts` sends it to Claude (`claude-opus-5-5`, structured
  output via zod) and the result is validated by the same `cleanSection`
  rules and saved as a **draft** (never auto-published — names in the prayer
  list must be eyeballed). Import fills every section regardless of role; the
  role limits apply to manual editing. Needs `ANTHROPIC_API_KEY` (server
  only; this site's OWN key, not another church's). Unset = the card says
  uploads are off. The PDF is processed in memory, never stored. A published
  bulletin is never overwritten by an import; an existing draft is replaced
  only after an explicit confirm.
- **Bulletin-by-email** (primary intake; upload above is the backup): staff email
  the PDF to `bulletin@theciscochurch.org` → Mailgun route → `POST
  /api/inbound/bulletin` (`lib/bulletin/inbound.ts`). Accepts only: a valid
  Mailgun HMAC signature (`MAILGUN_SIGNING_KEY`), a `From` that is a
  `cisco_staff` address, and a passing **DKIM** result for the From domain (read from the TOPMOST `Authentication-Results` header, which Mailgun adds; route forwards carry no X-Mailgun-Dkim-Check-Result). First real email worked 2026-12-17. Answers instantly, then
  reads/saves via `after()`; always a DRAFT, never published. Replies (to the
  sender + all admins) via `lib/mail.ts` using `MAILGUN_SENDING_KEY` — a key
  scoped to theciscochurch.org ONLY. `cisco_inbound_log` (migration 008) gives
  exactly-once processing and an audit trail. A resend replaces a prior
  email-created draft only if nobody has edited it since; published bulletins
  are never touched. Mailgun routes (account-level): prio 1
  `match_recipient("bulletin@theciscochurch.org")` → forward + stop; prio 5
  `match_recipient(".*@theciscochurch.org")` → stop (keeps other Cisco mail out
  of the account's catch-all → FiveSixteen n8n pipeline).
- **The theciscochurch.org inbox** (`/staff/mail`, admins only via `MAIL_ACCESS` in
  `lib/bulletin/schema.ts`): mail to any `@theciscochurch.org` address except
  bulletin@ is forwarded by Mailgun (prio 5 route) to `POST /api/inbound/mail`,
  stored in `cisco_mail` (migration 009; RLS on, no policies, service-role
  only). Built on the pattern EasyCaseload and FiveSixteen.church use for their
  admin inboxes, but WITHOUT the shared n8n router / `mail.inbound_emails` — Cisco
  keeps its own `cisco_` table (project rule) and never touches shared n8n
  workflows. Reads/replies/compose/archive are Route Handlers under
  `/api/staff/mail`. Replies and composed mail are sent as
  `hello@theciscochurch.org` through the domain-scoped Mailgun key, one message
  per recipient (max 25, deduped), threaded via In-Reply-To/References; sent
  rows keep `message_id` NULL (Mailgun redelivers a copy of mail sent to our own
  domain with the same Message-Id). HTML bodies render only in a fully sandboxed
  iframe with a no-network CSP; attachments are not stored (names/sizes only).
  **Text alert on new mail** (`lib/inbox/alert.ts`): OFF unless
  `MAIL_ALERT_SMS_ENABLED=true` + `OPERATOR_PHONE` + `TELNYX_API_KEY` +
  `TELNYX_FROM_NUMBER`; fixed-sentence text (never email content), skipped for
  suspected spam, at most one per 10 minutes.
  Feedback/survey FORMS are still out of scope — this is the mailbox only.
- Add the first admin: `node scripts/add-staff.mjs <email> admin "Name"`.
  After that, admins add people at `/staff/people`.
- Writes are Route Handlers only; saves carry `base_updated_at` so two people
  editing at once get a 409 instead of silently overwriting.
- `emailRedirectTo` is built from the request host, restricted to
  theciscochurch.org / www / localhost:3000 (`siteOrigin` in `lib/staff-api.ts`).
  The mailer only resolves the two production hosts, so **magic-link emails can
  only be tested on production**; locally use `auth.admin.generateLink`.

---

## Slide System

### Controller (`/slides/[deck]/controls`) — Joe's outline + clicker
- Gated by `PRESENTER_KEY` (entered once, held in `sessionStorage`).
- Layout: locked centered slide preview + controls on top; the **full sermon
  outline** scrolls in its own region beneath. Each slide's `outline_html`
  is a clickable segment — tap it and that slide goes to the screen. The
  current segment stays highlighted (Joe uses this to keep his place).
- Advance: tap preview (left quarter = back), Next/Back buttons, arrows,
  space, PageUp/PageDown (presentation clickers). `b` toggles Blank.
- Optimistic local advance; every change POSTs to the Route Handler.

### Screen (`/slides/[deck]`)
- Fullscreen (F key), dark, no site chrome.
- Follows the presenter when `is_live` (Realtime + 2s poll); self-paced otherwise.
- **Background layers**: decks may define looping videos/images in
  `cisco_decks.metadata->backgrounds`, keyed per slide via `cisco_slides.bg`;
  the active layer cross-fades on key change. Blank hides content, keeps the
  background running.
- Projector-legible: minimum body text 32px at 1080p, high contrast, no thin weights.

### Slide HTML
- HTML fragments in `cisco_slides.html`. **Sanitize on render**
  (`isomorphic-dompurify`) — always, even though only Joe authors slides.
- Styling comes from `app/slides/slides.css`, not inline styles in stored HTML.
- **Staged reveals**: elements with `class="stage"` + `data-stage="2|3"` fade
  in ~2.8s/5.6s after slide entry — long quotes land in one click, never two.
- Empty `html` = background-only slide (story beats live in the outline).

### Authoring + sync model
- Decks live in `lib/seed.ts` until Supabase is connected; export any deck to
  SQL with `node scripts/export-deck-sql.mjs <slug> <uuid>`.
- Without Supabase, deck state lives in the state route's process memory —
  cross-device sync works via the 2s poll. With Supabase, the DB is the store
  and Realtime pushes instantly (poll stays as fallback).

---

## Technology Stack

- **Next.js 16 (App Router)** + **TypeScript** + **React 19**. Never SvelteKit,
  Remix, Pages Router, or plain HTML.
- **Tailwind CSS v4 — CSS-first.** Design tokens live in `@theme` inside
  `app/globals.css`. There is **no `tailwind.config.ts`**.
- No CSS Modules, no styled-components.
- Fonts via `next/font/google`.
- Route Handlers for all writes. No Server Actions for presenter control.
- `npx tsc --noEmit` must exit clean before any session is declared complete.

### Modern platform usage (progressive enhancement only, never decoration)
- Fluid type/space with `clamp()`; `text-wrap: balance` on headings, `pretty` on body.
- Container queries for sermon cards.
- `@starting-style` for the hero entry sequence; CSS scroll-driven reveals below
  the fold with `@supports` guard. No scroll libraries.
- View Transition on sermon-card → sermon-page artwork where supported; plain
  navigation everywhere else.
- `dvh` for full-height surfaces. OKLCH `color-mix()` for derived hovers/tints.
- Everything animated stays on `transform`/`opacity` and respects
  `prefers-reduced-motion`.

### Infrastructure
- **Host:** main FiveSixteen droplet `67.207.83.48` (`ssh droplet`), app dir `/root/the-cisco-church`.
- **Reverse proxy:** Caddy as a host systemd service — proxies to `localhost:<host-port>`.
- **Container network:** `web` (external). This droplet has **no `n8n_default`** —
  the old rule referencing it is obsolete here.
- **Host port:** `3060` → container `3000` (3000–3050 are taken by other apps).

```bash
# Deploy / rebuild on the droplet
cd /root/the-cisco-church && git pull \
  && docker compose --env-file .env up -d --build
```

Caddyfile block (note: domain is **theciscochurch.org** — one "c" in "cisco"):
```
theciscochurch.org {
    reverse_proxy localhost:3060
}
www.theciscochurch.org {
    redir https://theciscochurch.org{uri} permanent
}
```

---

## Project Structure

```
project-root/
├── CLAUDE.md                    ← this file, authoritative
├── README.md
├── Dockerfile
├── docker-compose.yml
├── .env.example
├── next.config.ts               ← output: 'standalone', viewTransition flag
├── tsconfig.json
├── package.json
├── supabase/
│   └── migrations/              ← numbered SQL, source of truth for schema
├── app/
│   ├── layout.tsx               ← fonts, metadata, header/footer
│   ├── page.tsx                 ← homepage
│   ├── globals.css              ← Tailwind v4 @theme tokens + base styles
│   ├── sermons/
│   │   ├── page.tsx             ← archive
│   │   └── [slug]/page.tsx      ← single sermon
│   ├── slides/
│   │   ├── slides.css           ← scoped slide styling
│   │   └── [deck]/
│   │       ├── page.tsx         ← viewer
│   │       └── controls/page.tsx ← controller
│   └── api/deck/[deck]/state/route.ts
├── components/
│   ├── sections/                ← Hero, ServiceBand, Welcome, RecentSermons, Footer…
│   ├── sermons/                 ← SermonCard, DeckViewer, PointCard, ResourceCard…
│   └── slides/                  ← SlideFrame, PresenterControls, LiveViewer
├── lib/
│   ├── site.ts                  ← church details + TODO placeholders
│   ├── seed.ts                  ← fallback data mirroring the seed migration
│   ├── data.ts                  ← Supabase queries with seed fallback
│   └── supabase/
│       ├── client.ts            ← browser, anon key
│       └── server.ts            ← server, service role
└── public/
    ├── images/                  ← the four photos from PHOTO_GUIDE.md
    └── sermons/[slug]/          ← guide + slide PDFs
```

---

## Visual Identity — "Texas morning" (adopted 2026-08-15)

**Light, sunlit, celebrative.** The 2026-08-15 design refresh replaced the
dark espresso/gold site look (Joe: "too dark — must communicate life and
adventure") with a light palette inspired by the Oak Hills samples in
`photos/sample_*.png`. **The slide system keeps the old dark gold-on-espresso
identity** — slides are built for projectors in dark rooms.

**Naming:** the site brands as **"The Cisco Church"**. "Church of Christ"
appears **sparingly** — one footer mention on the homepage, no more. Voice:
energy, momentum, things happening. Never "small church / country church /
simple worship / the way we've always done it."

| Token | Hex | Use |
|-------|-----|-----|
| Cloud | `#FDFBF6` | Base page background |
| Sand | `#F5EEE1` | Warm alternate band |
| Ink | `#14333C` | Text on light; dark footer/resources field |
| Teal | `#0E7680` (deepened 2026-10-08: text 5.2:1 on Cloud) | Primary — hero field, headings accents, links |
| Deepsea | `#0B545D` | Deep teal band (service times, scripture), hovers |
| Coral | `#C94128` (deepened 2026-10-08: white text 4.9:1) | Energy — solid CTAs, arrows, "read" links |
| Clay | `#BF3F28` | Coral pressed/hover |
| Marigold | `#F7BB50` (lifted 2026-10-08: 5.0:1 on Deepsea) | Celebration accent **on dark fields only** (fails contrast on light) |

Dark-room tokens (Espresso `#17110D`, Pitch `#0D0906`, Lamplight `#C9A063`,
Cream `#F4EDE2`, Ash `#A2937F`, etc.) remain defined in `globals.css` for the
slide viewer/presenter only.

- **Display:** Bricolage Grotesque (bold/extrabold) — headings, card titles.
- **Hero voice:** Figtree 900 italic uppercase — the diagonal-field headline.
- **Serif:** Bodoni Moda italic — scripture passages and theses only.
- **Body:** Figtree. **Utility:** Figtree uppercase, `0.14em` tracking.
- Geometry is **rounded and friendly**: pill buttons, `rounded-2xl` cards,
  "snapshot" photos with slight rotation and tinted shadows.
- Signature device: **momentum diagonals** — the hero's clipped teal field
  and the mobile photo's slanted top edge. Don't spread diagonals everywhere.
- Shadows are ink/teal-tinted and layered — never flat `shadow-md`.

### Anti-generic guardrails (unchanged, non-negotiable)
- Never the default Tailwind palette; tokens above only.
- No full-bleed-photo + centered-headline + two-buttons hero. No three equal
  columns with circular icons. No gradient blobs. No uniform centered rhythm.
- Asymmetry over centering; editorial type scale (real size jumps); varied
  section rhythm; number only true sequences.
- Real language. "Sundays at 10:30, on Highway 6" beats "Join us for worship."
  If a sentence could appear on any church site in America, cut it.
- Layered, color-tinted shadows — never flat `shadow-md`.
- Motion: `transform`/`opacity` only, never `transition-all`, spring-ish easing
  300–450ms, one orchestrated hero sequence, staggered reveals below the fold
  only, `prefers-reduced-motion` respected and tested.
- Every clickable element has hover, focus-visible, and active states.

---

## Design Principles
1. Nobody reads — they scan. Short paragraphs, bold key points.
2. First impressions happen in half a second.
3. Never fake stock photos — a real, imperfect phone photo of the actual
   congregation beats polished stock every time.
4. Clarity converts. Pretty alone does not.
5. Cut copy in half, then in half again. A slide is one idea.
6. Service times and address stay easy to find at every screen size.
7. Speed is non-negotiable — 3s max on mobile with weak signal.
8. Design for the visitor: *"Is there a place for me here?"*
9. Fewer pages done well beats many mediocre pages.

---

## Launch Checklist
- [ ] Service times and location visible without scrolling on mobile
- [ ] Map link opens correctly on iOS and Android
- [ ] Recent sermons follow the hero and welcome sections
- [ ] Guide and slide PDFs download on mobile Safari
- [ ] `/sermons` archive sorts newest first
- [ ] RLS enabled and verified on every `cisco_` table
- [ ] Anon key confirmed unable to write — test it, don't assume it
- [ ] Anon confirmed unable to read `cisco_slides.notes`
- [ ] Realtime sync verified on two devices, then again after a network drop
- [ ] Presenter works on a phone with the deck projected elsewhere
- [ ] Slides legible from the back of the room at projector size
- [ ] Service role key absent from the client bundle (grep the build output)
- [ ] Lighthouse mobile performance ≥ 90
- [ ] Keyboard focus visible on every link and button
- [ ] Dockerfile and docker-compose building clean
- [ ] Metadata, favicon, OG image set for **theciscochurch.org**

---

## Local Development
- `npm run dev` on `http://localhost:3000`. Never screenshot `file:///`.
- If the server is already running, do not start a second instance.

## Screenshot Workflow
- `node screenshot.mjs http://localhost:3000 [label]` → `./temporary screenshots/`
- Read the PNG with the Read tool and analyze directly.
- Minimum 2 comparison rounds before presenting. Be specific.
- Screenshot mobile (390px), desktop (1440px), and slides at 1920×1080.

---

## Hard Rules
- Next.js App Router only. No pages/sections/features outside the Scope Fence.
- No table without the `cisco_` prefix. No table without RLS.
- Never touch other projects' tables on the shared instance.
- Service role key never reachable by a browser. No anon writes, ever.
- Never render stored slide HTML without sanitizing.
- No `transition-all`. No default Tailwind blue/indigo.
- Containers always on the external `web` network (this droplet has no `n8n_default`).
- Never commit `.env`. No `console.log`/`console.error` in production paths.
- Never invent church details — `TODO` in `lib/site.ts` and tell Joe.
- Domain is **theciscochurch.org** everywhere.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
