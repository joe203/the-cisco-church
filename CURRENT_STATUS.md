# CURRENT_STATUS — TheCiscoChurch.org
Updated: 2026-12-31 · Read this first when starting a new session.


## TO DO (Joe, 2026-12-02)
- **Beliefs and core values page** — who we are, for visitors. Not built; Joe to write the
  content. Once it exists, add it to the assistant's material (`lib/assistant/knowledge.ts`) so
  belief questions get real answers instead of "a page about what we believe is being written."
  (Core values already exist for members in `lib/together/values.ts` — Joe decides what's public.)
- **Short videos on common belief questions** — Joe records them from the questions collected at
  /staff/questions → "About what we believe"; then the assistant points people to each video.

## Eyes Forward (Jan 3) announced + spotlight clears itself (2026-12-29)
- Title slide, hook, teaser, thesis, key verse from Joe's Jan 3 article. No series (he hasn't named January's).
  STILL TO ADD from his final outline: points, handouts, slides (his PDF is a working draft).
- Homepage: a lesson disappears at 2 PM on its Sunday; no section until the next one is posted.
  Open pages refresh at that moment too (`siteMoment` in `lib/series.ts`).

## Private areas grouped under headings (2026-12-31)
- Both lists follow `private/groups.json` (git-ignored; copy to the droplet with the documents). Documents both groups
  read moved to `private/shared/`. One document is still elders only: Joe wants it reorganized as a guided path before
  leaders get it; then move its folder from `private/elders/` to `private/shared/`.
- A section address that no longer exists sends the reader to its document.
- A year-at-a-glance planning page is coming from Joe (private planning document, NOT a public calendar).

## Leadership area: first document — LIVE 2026-12-30
- A folder document in `private/leadership/` (git-ignored), copied to the droplet by hand (it uses new display
  pieces, already deployed). Wording changes: copy the folder again, no deploy.
- New in `charts.json`: `words` (two columns of wording) and `cycle` (steps that loop). Documents can hold
  `[text](https://…)` links. Section pages now say Back to "the document's title".

## Elders area: longer documents with charts (2026-12-30)
- Folder documents: short version + a page per section + charts (see the CLAUDE.md scope fence). The first one is up
  for the elders, marked Draft; Joe is still revising it. To update: edit the local `private/` folder, copy it to the
  droplet, no deploy. When it is final, remove its `Draft:` line. Its own handoff notes sit beside Joe's source files.
- The GitHub repo was STILL PUBLIC on 2026-12-30.

## Elders + leadership areas — LIVE 2026-12-28
- See the CLAUDE.md scope fence. Elders: first document is up. `/leadership` is live and empty; Joe is choosing its first items.
- Joe decided to keep both passwords as they are.
- The GitHub repo was STILL PUBLIC when last checked 2026-12-28 (Joe is switching it to private); the droplet pulls over SSH (`git@github.com:`), not the old token.

## Sunday, Dec 27 slides: sermon deck, songs, announcements (2026-12-26)
- **The Gift of Remembrance** deck `the-gift-of-remembrance` (`seed-deck-18`): Joe's 25 audience slides from
  sermon-framework `sermons/012-Gifts-Worth-Giving/Dec_27/presentation/audience/`. Held until Sunday.
  No presenter outline on the site (he preaches from Church Slides).
- **/songs**: 46 slides from the Church Slides project "Dec 27 sermon" (songs + sermon are one project now).
  The sermon's 38 clicks are collapsed to its title slide, so slide numbers after 36 differ from Church Slides steps.
- **/announcements**: Dec 27 week, 6 slides from `Dec_27/announcement_slides/` (PNG, no PDF; welcome slide left off);
  goes live at midnight as Sunday begins. The page had not been updated since Nov 1.

## The Gift of Remembrance — points + handouts (2026-12-26, Joe OK'd deploy)
- From Joe's "Gift of Remembrance - sermon notes FINAL". 6 short points; reflection guide (6 questions,
  MY DRAFTS built on his printed handout's take-home questions); 3 quotes = his lines word for word.
  Key verse Lamentations 3:21–23 (3:21 is on his printed handout; Joe didn't name it separately).
- PDFs in `public/downloads/the-gift-of-remembrance/`. Hidden until Sunday Dec 27 begins. No online handout page.
- 2026-12-27: Joe's own two-sided printed handout ("What Will You Carry Forward?") was missing; added as the
  "Take-home handout" piece. For any lesson: save the PDF as `public/downloads/<slug>/handout.pdf` and deploy; it lists itself first.
- The deck (`seed-deck-18`, 25 slides) was added separately; its presenter outlines are not filled in.

## The Gift of Hope — deck + handouts — LIVE 2026-12-20 (cd3dfff), synced
- From Joe's "Gifts Worth Giving - lsn 2 - WHITE notes" + his 13 slides. Deck `the-gift-of-hope`
  (`seed-deck-17`), `public/sermons/the-gift-of-hope/slides/01–13.jpg`; presenter outlines = that
  stretch of the notes. Key verse Romans 15:13 (NIV). 6 short points; reflection guide (6 questions,
  MY DRAFTS except Q3 = Joe's own); quotes = his 2 "Gold nugget" lines + slide 8. PDFs in
  `public/downloads/the-gift-of-hope/` (built from a dev server with the Supabase env blanked, so
  it read the seed). No online handout page (like /gift01) for this lesson.
- After deploy: `node scripts/sync-sermons.mjs`.

## Guest spotlight — Landon Thompson, "The Gift of Presence" (2026-12-09, NOT deployed yet)
- In a guest's week the homepage spotlight is the guest's lesson (`GuestSpotlight.tsx`), not Joe's
  next one: title, Joe's title slide (`public/sermons/the-gift-of-presence/title-slide.jpg`), short
  bio, directions, and an unnumbered "Guest" stop in the series track. Joe's next lesson returns
  at `handoffAt` (2 PM Cisco) that Sunday (`guestSpotlight()` in `lib/series.ts`). No sermon page,
  no DB row, nothing to sync. Data: `guestSundays` in `lib/site.ts`. Bio = Joe's words, lightly shaped.

## The Gift of Perspective — deck + handouts, held until Sunday (2026-12-04, NOT deployed yet)
- From Joe's "Gifts Worth Giving - lsn 01 fnl" notes + his 16 slides. Deck `the-gift-of-perspective`
  (`seed-deck-16`), `public/sermons/the-gift-of-perspective/slides/01–16.jpg`; presenter outlines =
  that stretch of the notes. 6 short points; reflection guide (6 questions = MY DRAFTS), sermon
  handout, quotes (his 3 "Gold Nugget" lines, word for word). PDFs in `public/downloads/the-gift-of-perspective/`.
- Sermon page "Take it with you" now has a **Handouts → Read them online** card to /gift01
  (`onlineHandouts` in `lib/downloads.ts`).
- Still no key verse (Joe hasn't named one). No photo of Joe's dad slide ("Show picture of Dad").
- After deploy: `node scripts/sync-sermons.mjs`.

## /gift01 — Lesson 1 handouts as a web page (tabs + share form) — LIVE 2026-12-04
- Joe's 6-page handout "Seeing the Bigger Picture" (The Gift of Perspective, Dec 6) as a reading
  page: `app/(site)/gift01/page.tsx`, his wording unchanged (page 3 uses his revised "God Dwells
  in His People" paragraph). Sticky chapter bar + CSS scroll progress bar (`globals.css`).
- Joe chose the name **gift01**. /gift1, /gifto1, /gift-01, /perspective redirect to it
  (redirect matching ignores case — never add a case variant of /gift01 itself: it loops).
- **Three tabs at the top** (Joe: no new addresses): 1 The bigger picture (`/gift01`),
  2 Five habits (`?part=habits`, Handout 02), 3 Tell us your thoughts (`?part=share`, Handout 03).
- The share form emails the **admins only** (not the office — concerns can be personal) via
  `app/api/gift01/share/route.ts`; nothing stored. Name + message required; honeypot; 6/hour per IP.
  Reply-To = their contact if it's an email.

## Gifts Worth Giving — Lessons 2–3 + "New series" on the homepage — LIVE 2026-12-04 (bcb4d4e), synced
- Joe: 3 lessons only — Dec 6 Perspective, Dec 20 Hope, Dec 27 Remembrance. **No sermon Dec 13**
  (nothing posted for it; Dec 7–13 the homepage shows "Coming up" The Gift of Hope).
- Hope + Remembrance: title slides from Joe, hook/teaser/thesis from his articles word for word.
- Homepage spotlight: coral "New series: <title>" chip on a series' lesson 1 (while upcoming);
  the track is headed "<series>: the whole series" + the series tagline.
- After deploy: `node scripts/sync-sermons.mjs`.

## Gifts Worth Giving, Lesson 1 — The Gift of Perspective announced — LIVE 2026-12-02 (5c89c04), synced
- New December series `gifts-worth-giving` (series art = Joe's "Gifts Worth Giving Sermon Background").
  Lesson 1 (Dec 6): title slide `public/sermons/the-gift-of-perspective/title-slide.jpg`; hook,
  teaser, thesis from the Dec 6 bulletin article, word for word. **No key verse** (Joe hasn't named one).
- Joe's files: sermon-framework `sermons/012-Gifts-Worth-Giving/`. Slides also exist for
  Dec 20 (The Gift of Hope) and Dec 27 (The Gift of Remembrance); Dec 13 title unknown. Not added yet.
- Deployed, then synced to the DB (check passed).

## Watch page + assistant on the homepage (2026-12-02, NOT deployed yet)
- `/watch` (nav "Watch"): only sermons with video; "Ask about it" → `/ask?about=<slug>`.
- /sermons cards show Video / Handouts tags; "Just the videos" link at the top.
- Homepage: `HelpBand` after the service band — 4 quick-answer buttons → `/ask?q=<id>`.
- Assistant: full video list → /watch; per-sermon questions; `need` → tailored help card
  (crisis = 988/911 first); `/staff/questions?show=belief` filter.

## Church assistant — /ask (built + deployed 2026-12-01)

- **Reworded + quick answers (2026-12-01, NOT deployed yet):** headline "We're here to help.";
  7 tap-to-answer questions from `lib/assistant/ready.ts` (no AI, instant; logged as outcome
  `ready`, shown as "Quick answer (no AI)" at /staff/questions). Typed matches + 30-min repeat
  cache also skip the model.

- Public page, "Ask" in the main nav + a link on /sermons + sitemap. See CLAUDE.md scope fence.
- Files: `lib/assistant/{knowledge,answer,guard}.ts`, `app/api/assistant/route.ts`,
  `app/(site)/ask/page.tsx`, `components/assistant/Assistant.tsx`, `app/staff/questions/page.tsx`
  ("Questions" in the admin nav). `expectations` is now exported from `Welcome.tsx` (reused).
- Migration `036_assistant.sql` APPLIED 2026-12-01; anon can't read or write (tested). Test rows deleted.
- Tested locally (port 3071 — port 3000 was another project): your "new church" question,
  which sermons have video, times/place, a request for the full notes (declined, points to the page),
  a crisis message (988/911 + office), a doctrine question (points to sermon + Joe), a follow-up.
  2–6 s per answer. Screenshots at 390 + 1440.
- Joe's decisions (2026-12-01): public; save questions (nothing about the person); may quote
  short excerpts from his notes/transcripts but never hand out the full outline/transcript;
  name "Church assistant".
- Joe's full notes closed off (2026-12-01, Joe asked): they had been readable with the public key
  AND sent (hidden) in the page data of every sermon page, slide screen and the presenter page.
  Now public decks carry no outline; the presenter gets it from the key-gated state route after the
  key is entered; the assistant reads it with the service key. Migration 037 revokes anon's
  column grant (applied after the deploy). `sync-sermons.mjs --public` no longer checks outlines.
  Lint errors in LiveViewer/Presenter (5) are older than this and were left alone.

## Lesson 5 — The Family Business: deck + handouts, held until Sunday (2026-11-28)

- Built from Joe's `The Family of God series - lsn 5 - notes` + his 14 slides (title first).
  Deck `the-family-business` (`seed-deck-15`), `public/sermons/the-family-business/slides/01–14.jpg`;
  presenter outlines = that stretch of the notes. Slides include photos of Joe and his wife (his deck).
- Points short; reflection guide (6 questions = MY DRAFTS), sermon handout, and quotes (his 3
  "golden nugget" lines, word for word). No recap/summary. All hidden until midnight Sun Nov 29.
- Synced to the DB BEFORE deploy this time (safe: the Sunday hold was already live), so handouts
  could be built from the running dev server.

## Members' meeting prep page — /together/meeting (built 2026-11-26, NOT deployed)

- For the Sun Nov 29 vision meeting. Same sign-in as /together; banner + "Get ready for Sunday"
  button added under the /together opening. Dev preview: `/together/meeting/preview`.
- All content in `lib/together/meeting.ts`: the 7 core values turned into questions ("the filter"),
  six conversations (Lord's Supper, singing, worship room/pews→chairs, Wednesday nights, how we choose events/VBS, how we plan/recruit/train — Dec–Jan planning season), an
  event "bar", ground rules. Wording is MY DRAFT from Joe's notes. **Meeting time/room is TODO**
  (`MEETING.when`, hidden while null). "Send an idea" reuses the existing IdeasModal.
- "Still taking shape" note at the top while `MEETING.draft` is true (Joe may add ideas for a few days); set false when he stops.
- After the meeting: take the banner off /together (or point it at results).

## Lesson 5 — The Family Business announced (2026-11-24)

- Title slide `public/sermons/the-family-business/title-slide.jpg` (Joe's redesign with blue accents, replaced artwork.jpg 2026-11-26), hook, one-sentence teaser, Luke 2:49
  (NKJV, Joe chose it 2026-11-24 because it keeps "business"), from the Nov 29 bulletin article + series recap. No notes yet: when they
  come, build the deck/points like Lesson 4. Joe's 1920x1080 copy: sermon-framework
  `.../lsn 05 Nov 29/slides_worship/The-Family-Business-01.png`.

## Lesson 4 — quotes added; lesson CLOSED, no video (2026-11-24)

- Joe asked for the Quotes handout after Sunday: 3 lines he highlighted in his notes, word for word
  (`nuggets` in seed, `public/downloads/thankful-to-be-his/nuggets.pdf`).
- The lesson was NOT recorded, so there will never be a video. Leave `youtube_url` empty.
- Still no recap or summary, per his earlier request.

## Lesson 4 — Thankful to Be His: deck + handouts, held until Sunday (2026-11-20)

- Built from Joe's `The Family of God series - lsn 4` notes + his 15 slides. Deck
  `thankful-to-be-his` (`seed-deck-14`): existing title slide as 01, his 15 as 02–16
  (`public/sermons/thankful-to-be-his/slides/`); each presenter outline = that stretch of notes.
- Joe asked for ONLY: slides, reflection guide, sermon handout (follow-along). No recap, no
  quotes, no summary. Points are deliberately short ("don't give away the whole sermon").
  The 6 reflection questions are MY DRAFTS.
- **New rule (Joe, 2026-11-20): a lesson's slides, points, and handouts appear only once its
  Sunday begins in Cisco (midnight).** `isReleased()` in `lib/series.ts`; gates the sermon page
  (deck + points), handout listings, `/downloads/[slug]/[piece]` (production only, so
  build-handouts still works locally), and the public `/slides/[deck]` screen. Presenter
  controls are NOT gated. Before Sunday the page shows the title slide, hook, teaser, verse.
  The PDF/JPG files themselves are reachable by exact URL — it hides, it doesn't lock.
- Handouts must be rendered locally against seed data before the DB sync:
  `NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:9 npm run dev`, then build-handouts.

## Lesson 4 — Thankful to Be His + new homepage sermon section (2026-11-17)

- Lesson 4 announced: title slide `public/sermons/thankful-to-be-his/artwork.jpg` (deployed e85f0eb).
  Joe's copies (1920×1080) in sermon-framework `.../lsn 04 Nov 22/`: the title slide AND
  `Family of God - blank title background.png` (the series background with the title area
  cleaned, for future title slides; render text over it with Playfair Display + Montserrat).
- Homepage spotlight redesigned from Joe-approved mockup (https://claude.ai/artifact/8h7vUmfeXcCc7vS35TmFaj):
  `components/sections/SermonSpotlight.tsx` + `components/sermons/SeriesTrack.tsx`. New column
  `hook` (migration 035, APPLIED 2026-11-17). Teasers are now ONE short sentence (Joe: "we don't
  really need a long teaser"); the lesson page's "About" shows it until the summary is written.
- No Lesson 4 notes yet — when they come, build the deck/points like Lesson 3.

## The Family of God, Lesson 3 — Learning to Love Like Family — LIVE 2026-11-17 (9d37a21, 95fb04f)

Built from Joe's `Sermon-Notes-Print-Learning-to-Love-Like-Family.pdf` + his 23 slides.
Deck `learning-to-love-like-family` (`seed-deck-13`): existing title slide as 01, then his 23 in
notes order (`public/sermons/learning-to-love-like-family/slides/NN.jpg`); each presenter outline
is that stretch of the notes. Sermon page: 6 points (his 5 + closing), summary, quotes (his marked
one + 2 chosen by me), 6 reflection questions that are MY DRAFTS (Joe to review). Synced to the DB
and checked. Handouts were rendered from production (`HANDOUT_BASE=https://theciscochurch.org`)
because the local dev server crashed. Left out: "Positive comments about being family – ?" (blank
in notes). Piano and "spirit in a cage" illustrations only mentioned briefly. No YouTube link yet.
- A stale local `next dev` (PID 40240, port 3000) was crashing ("Jest worker ... exceptions");
  restart it before the next local session.

## "How's it going?" feedback page — LIVE 2026-11-12 (3eafcbd)

`/together/feedback`, four steps (see CLAUDE.md scope fence). Linked from the bottom of /together.
Files: `components/together/{FeedbackPage,FeedbackForm,FeedbackGate}.tsx`, `app/together/feedback/`
(+ `enter/route.ts`), `app/api/together/feedback/{route,link/route}.ts`, `app/api/staff/feedback/export`,
`lib/feedback/{schema,data,access}.ts`, `lib/together/values.ts`,
`app/staff/feedback/page.tsx` (admins; "Feedback" in staff nav). Migration `034_feedback.sql`
APPLIED 2026-11-12 (RLS on; anon can't read or write — tested). Dev preview:
`/together/feedback/preview` (never posts). Walkthrough tested in a browser at 1440 + 390.
- `TRIES` (step 3) holds 4 placeholder ideas from /together — **Joe to send his own list.**
  Never rename a key after responses arrive.
- Sign-in is an emailed link (Joe, 2026-11-12). Tested locally with a hand-made link (forged
  link refused; real link signs in; /together cookie alone does NOT open it). The email itself
  only sends from production (needs MAILGUN_SENDING_KEY). **13 of 41 members have only a cell
  number on file** — they can't get a link until an email is added (the gate offers "Ask to be added").
- Age range added; "about you" answers are their own columns in migration 034,
  plus a `cisco_feedback_latest` view. /staff/feedback filters + "Compare groups" table + CSV
  download are type-checked but not yet seen with real responses.
- **Joe is taking the survey himself first.** Mark his response as a test once it's in:
  `update cisco.cisco_feedback set is_test = true where member_name ilike 'Joe%';` (check the
  row first). Test rows are listed on /staff/feedback but left out of every total.
- Every tap question is required and opens one at a time (Joe, 2026-11-12). Step 1 is
  "A little about you" and includes a 1–10 tradition scale (wording in `TRADITION_LEFT/RIGHT`).
- No "worse" option in step 2 on purpose; concerns go to the private box (suggestion required).
- `/staff/feedback` type-checks but hasn't been viewed with real data yet.

## Bulletin "Good news" section — LIVE 2026-11-11 (a5314fd)

- Praise reports are their own section ("Good news", column `praise`, migration 033 applied).
  On /bulletin it follows "This week"; first sentence of each report bold. Secretary can edit
  it; it starts empty each new week.
- PDF import rewritten to find sections by content, not position (Cyndi's layout changed for
  Nov 15 and the old reader dropped the order of service, Bible Study notice, prayer + nursing
  home lists, praise reports, and 4 of 5 series weeks). Effort medium → high. Not yet tested on
  a fresh upload — check the next one closely.
- Nov 15 draft filled in by hand from the paper copy; Joe reviews and publishes.
- "Family of Jon Denison" is correct — Jon died Sun Nov 8. Article label: leave as is; Joe
  will ask Cyndi to drop "A Word of Encouragement" from the paper.
- Joe wants a **redesign of the paper bulletin** later, modeled on the online layout.

## Sermons now come from the database — LIVE 2026-11-09 (9dfdb0b)

- Migrations 031 + 032 applied. Public reads 12 sermons / 3 series / 1 speaker / 12 decks;
  anon can't write and can't read `cisco_slides.notes` (tested).
- **Weekly routine:** edit the sermon in `lib/seed.ts` → `node scripts/sync-sermons.mjs` (syncs
  and checks every field; `--public` re-checks as a visitor). Open pages update in ~1s, no
  reload (tested). New PDFs/slide images in `public/` still need a deploy first — sync after.
- All 75 public pages matched the pre-switch snapshot (only "This Sunday" → "The latest lesson",
  which is the date rolling over).
- Slide state now lives in `cisco_deck_state` (no more `offline:true`). Presenter live → advance
  → end tested via the state route; the screen followed. Still do a two-device check before
  the next Sunday that uses web slides.
- Undo: drop the "cisco public read" policies (site falls back to seed instantly).
- Same day: four members' sign-in emails corrected in `cisco_together_members` (DB only).

## The Family of God, Lesson 2 — A Place to Belong (2026-11-08 — committed + deployed, 9e09616)

`/sermons/a-place-to-belong` built from Joe's `A Place to Belong fnl v2.pdf` (Nov 6): 6 points (his 5
sections + closing), summary, Ephesians 2:19 key verse, migration 029 (not applied). Handouts built
(guide, recap, sermon handout, quotes). Quotes are 3 of Joe's own nugget lines, chosen by me; the 6
reflection questions are MY DRAFTS — Joe to review, then rerun
`node scripts/build-handouts.mjs a-place-to-belong`. No YouTube link yet. If he cut material
while preaching, trim the points to match.
DECK (deployed 60d1719): Joe's 21 slides in the order he sent them,
`public/sermons/a-place-to-belong/slides/NN.jpg`, `seed-deck-12`, migration 030 (not applied; deck
uuid c1…012, sermon_id filled in by hand — the export script always writes null). Each slide's
presenter outline is that stretch of his fnl v2 notes.

## Always-current pages (built 2026-11-06 — deployed 2026-11-08, 7142833, verified live)

Joe kept seeing old content until he refreshed: public pages used `revalidate` (saved
copies served stale while rebuilding, with `stale-while-revalidate` of about a year).
Now fresh per visit, and open pages stay current. Standard and mechanics are in
CLAUDE.md under "Always current". Migration 028 (bulletins in the Realtime publication)
IS applied. Verified against a local production build; check deployment state with
`git log` on the droplet.

**Still true and Joe's decision is open:** the live database holds only 6 tables
(bulletins, directory submissions, inbound log, mail, staff, together members). Sermons,
decks, events, and announcements live in code (`lib/seed.ts` etc.) and migrations
001–006 and 010–021, 024–027 are unapplied, so those changes need a deploy. Moving
sermons into the database would be its own project.

## The Family of God, Lesson 1 — The Father Who Never Gave Up (filled in 2026-10-31 — NOT yet committed/deployed)

`/sermons/the-father-who-never-gave-up` (Nov 1, 2026; Romans 8:15 + Luke 15). Built from Joe's
`The Family of God Series lsn 1 fnl v3.pdf` notes (v3 cut the OT-climax block, the Hebrews-mishearing line and the "earthly parents" aside; site updated to match) + 12 audience slides (sent as PNGs, put in
preached order, `public/sermons/the-father-who-never-gave-up/slides/NN.jpg`, `seed-deck-11`).
Each slide's presenter outline is that section of his notes; the hymn and the two Jefferson Fisher
clips are played by Joe, not hosted. Migrations 025 (content) + 026 (deck), not applied. Handouts
built (guide, recap, outline, quotes). Quotes 1–2 are Joe's marked picks; quote 3 and all 6
reflection questions are MY DRAFTS — Joe to review, then rerun
`node scripts/build-handouts.mjs the-father-who-never-gave-up`. No YouTube link yet. If he cuts
material while preaching, trim the points to match (memory: content matches what was preached).

VIDEO SLIDES (2026-11-02): the two Jefferson Fisher clips failed to play on Sunday, so they are now
slides 6 and 10 of a 14-slide deck — `videoSlide()` in `lib/seed.ts` (a `<video class="slide-video">`
streamed from Joe's FiveSixteen host, media.fivesixteen.church, preload none). `DeckViewer` lists any
video slide under the slides as "Watch the clips" jump buttons. Works for any future deck.
CLIPS REMOVED (2026-11-11, Joe): the sermon video now includes both clips and the originals are going
private, so the two video slides came off — the deck is back to 12 slides; their outline notes moved
into slides 5 and 8. Synced to the database (live). `videoSlide()` and the viewer support stay for future decks.

## Directory form (built 2026-10-28 — NOT yet committed/deployed)

`/directory` — paper "Church Directory Information Update" as a web form (source photo
`photos/directory_qtns.jpg`). Files: `app/(site)/directory/page.tsx`,
`components/directory/DirectoryForm.tsx`, `app/api/directory/route.ts`,
`lib/directory/{schema,guard}.ts`, migration `023_directory.sql` (**NOT applied yet** —
until it is, submissions are emailed but not saved). Required: household name + your name + the yes/no choice;
email or cell. People are rows (name/cell/email/birthday); children are rows; address,
home phone, anniversary, status radio, "don't publish" box. No confirmation email to the
family (open form + user-supplied address = relay risk). The guard's state is in memory
(a deploy reopens a paused form). A test submission "ZZ Test" was emailed to the office
on 2026-10-28 while testing locally.

## Hold On to What Is Good, Lesson 4 — Hope For The Family (added 2026-10-26 — NOT yet committed/deployed)

`/sermons/hope-for-the-family` (Oct 25, 2026; 1 Cor 3:10–17 + 1 Thess 5:21). Content comes from Joe's
Oct 25 sermon notes only (what was preached), not the longer planning notes. 12-slide deck from
`Hope_for_the_Family_Audience_Slides.pdf` (`public/sermons/hope-for-the-family/slides/`, seed-deck-10,
migrations 020 + 021, not applied). Handouts built (guide, recap, outline, quotes). The 6 reflection
questions and 3 quotes are MY DRAFTS for Joe to review, then rerun
`node scripts/build-handouts.mjs hope-for-the-family`. No YouTube link yet (`youtube_url` null).

## The New Thing, Lesson 1 (added 2026-10-24 — NOT yet committed/deployed)

`/sermons/make-room-for-a-new-life` (Sept 13, 2026, Isaiah 43:16–19), series "The New
Thing" (`newThingSeries` in `lib/seed.ts`, migration `018_make_room_for_a_new_life.sql`,
not applied). Built from Joe's notes + YouTube description in
`~/web_apps/sermon-framework/sermons/007_TheNewThingSeries/` (matches the preached cut).
YouTube: https://youtu.be/ykh8tU1NV2M. Artwork = the lesson title slide. Only Lesson 1 is
on the site; Lessons 2 (Resistance) and 3 (What Could Be) are not, so the series strip is
hidden and the label reads "Lesson 1" (no "of N"). No handouts/guide built (nuggets are
drafts; `guide_questions` empty).
Handouts built 2026-10-24 (public/downloads/make-room-for-a-new-life/: guide, recap, outline = "Sermon
handout", quotes). The 6 reflection questions and the 3 quotes are MY DRAFTS from Joe's notes —
Joe to review/replace, then rerun `node scripts/build-handouts.mjs make-room-for-a-new-life`.
Joe removed the 9/11 "We Remember" slide, so the deck is 30 slides (export slides 2–31).
Deck added 2026-10-24: `make-room-for-a-new-life` (30 slides, `public/sermons/make-room-for-a-new-life/slides/NN.jpg`,
migration `019_make_room_for_a_new_life_deck.sql`, `seed-deck-9`). Source = the 31-slide
`NewLife_Sermon_Deck_COMPLETE_fnl.pptx` saved Sept 12 1:24 PM (copy in `incoming/`); the
34-slide copy in sermon-framework (8:47 AM) is the earlier draft with build slides, and the
preaching sheet `public/preach/new-life.html` still maps THAT one (34). Exported with
PowerPoint COM (`Presentation.Export(dir,"JPG",1920,1080)`). Slide 4 (Isaiah text) has a
slight line overlap that is in Joe's original deck.

## Events page (built 2026-10-24 — NOT yet committed/deployed)

`/events` is ONE timeline in date order for the coming week. Window = today through
the Sunday ten days after the most recent Thursday (`windowEnd` in `lib/events.ts`),
so it rolls forward by itself every Thursday, when the secretary's announcements
arrive (Fri-Wed ends next Sunday; Thu on ends the Sunday after). Weekly (Mon Ladies
Bible study, Wed evening) and monthly (First Sunday = first Sunday of the month)
events repeat on each date they fall; one-offs live in `datedEvents` (exact `date`).
`big: true` on a one-off shows it under "Mark your calendar" up to 10 weeks ahead.
Each event has `photos[]` that rotate week by week (First Sunday: congregation.jpg +
fellowship-ladies.jpg; Wednesday: youth.jpg; Ladies Bible study has none yet — Joe is
building an image library; add files to `public/images/` and list them). Ticket-stub
cards: stub shows the DATE; color = one-off / monthly / weekly. Headline: "New things
are happening here. Come get in on it." Confirmed by Joe: First Sunday is the first
Sunday of the month (next: Nov 1). Not built yet: past announcement weeks archive.

## Announcements page (built 2026-10-23; weekly archive added 2026-10-29)

AUTO-SWITCH (2026-10-29): each week is dated by its Sunday and goes live at 00:00 Cisco time that
Sunday (the moment Saturday ends) — `getWeeks()` in `lib/announcements.ts`; pages are
`force-dynamic`. Until then the previous week stays up and the new one 404s everywhere, so a
new week can be committed/deployed any time after Thursday with no timing worries.
`/announcements` = the current week (jump chips, big slide, plain-text details, welcome card,
"Earlier weeks" links). The 3 weeks before it are at `/announcements/<date>` (noindex), minus
any slide marked `"currentOnly": true` (the prayer-request slide: names + health needs).
Weekly flow (Joe sends the PDF on Thursday): `node scripts/build-announcements.mjs "<pdf>"
--date <Sunday> --skip 1` (needs `pdftoppm`; page 1 "We're glad you're here" is skipped
because the page header has its own card) -> fill `title/alt/details` in
`lib/announcements/<date>.json` (set `currentOnly` on the prayer slide) -> add any new dated
event to `lib/events.ts` -> tsc, screenshot, commit, deploy. The script writes
`public/announcements/<date>/NN.webp`, keeps the newest week + 3 earlier and deletes older ones,
and regenerates `lib/announcements/weeks.ts`. Joe's PDFs live in
`~/web_apps/sermon-framework/sermons/<series>/<lesson>/`. Public choices by Joe: prayer
slide and "silence phones" slide are published. QR slides for the looping screen are in
`QR_codes/` (announcements, bulletin, website) and never change.
Nov 1 deck (7 slides; Joe had the 9:00 AM "Sunday Morning Bible Study" slide removed — it was a mistake): Friendsgiving (Wed
Nov 18, `big` event on `/events`).

## 2026-10-08 session — launch pass (everything below is committed + deployed)

**Launch-readiness check done.** Live Lighthouse (mobile): performance 97–98,
accessibility / best-practices / SEO 100 on /, /sermons, /sermons/[slug],
/downloads, /bulletin. DB verified: RLS on all 4 `cisco_` tables, anon can read
only the published bulletin and write nothing; secrets absent from the client
bundle; staff routes gated; forged inbound mail rejected. 25 pages / 62 assets
crawled, none broken. Only 4 tables exist in the DB (bulletins, staff, mail,
inbound_log) — sermon/deck migrations 001–006 are still NOT applied; the site
runs from `lib/seed.ts`.

**Domain.** `ciscochurchofchrist.org` (+www; NOT "theciscochurch…") now
301-redirects to theciscochurch.org via a Caddy block (path preserved). Its DNS
stays at **HostGator** — only the `@` A record was changed to 67.207.83.48
(cPanel Zone Editor). Do NOT move its nameservers: the mail/MX/SPF/DKIM records
live there. If DNS ever looks wrong, HostGator's two nameservers can briefly
disagree; wait before touching Caddy (failed cert attempts rate-limit).

**Downloads.** Pieces are now: Reflection guide, Sermon recap, **Quotes**
(key `nuggets`), **Sermon handout** (key `outline`). "Gold nuggets" is Joe's
private term — never on the site. Every sheet carries "Joe Cabrera, Minister".
All three guides are generated from `guide_questions` (the two older hand-made
Word PDFs were replaced; `guide_url` points at `/downloads/<slug>/guide.pdf`).
Earlier lessons use the same horizontal card as the latest, smaller. "View"
opens the sheet in a dialog (`components/downloads/ViewModal.tsx`, iframe of
`/embed/[slug]/[piece]`). Pagination for 10+ lessons is not built.

**Phone hero.** `HeroVideoMobile.tsx`: a still of Joe preaching paints first,
then the same hero edit as desktop (960x540, 1.2 MB, `hero-reel-v5-mobile.mp4`)
fades in only once actually playing; falls back to the still on data-saver, 2G,
reduced motion, or a stall. When the desktop edit changes, re-encode both the
desktop and `-mobile` files and regenerate `joe-preaching.jpg` (frame 6.2s).

**Share/SEO/headers/speed/contrast.** `app/opengraph-image.jpg` + `twitter-image.jpg`
(1200x630), `robots.ts`, `sitemap.ts`, security headers in `next.config.ts`
(HSTS, nosniff, X-Frame SAMEORIGIN, Referrer, Permissions), sermon artwork via
`next/image`, Archivo/Newsreader fonts not preloaded (slides only). Colors
deepened for 4.5:1: teal `#0E7680`, coral `#C94128`, marigold `#F7BB50`; muted
text is `text-ink/72` minimum.

**Open for Joe:** change PRESENTER_KEY (`1701` is guessable — slides are unused
right now, left as is by choice); real end-to-end test of bulletin@ and
hello@ email; publish the Oct 11 bulletin draft; Cisco-specific Telnyx key;
better photos/clips for the phone hero and OG image when available.
**Don't deploy during Sunday service** (a deploy resets in-memory slide state).

## OPEN ITEMS (updated 2026-10-01, end of the bulletin/mail build session)

Live at theciscochurch.org: bulletin, staff login, PDF upload, bulletin-by-email,
admin inbox, text alert on new mail. Details are in CLAUDE.md -> "Bulletin + staff
area" and the sections below. What is NOT finished:

1. **Replace the borrowed Telnyx key** (Joe, next week). The droplet `.env` uses
   EasyCaseload's `TELNYX_API_KEY` / `TELNYX_FROM_NUMBER` (copied server-side
   2026-10-01). Create a Cisco-specific key, swap both values in
   `/root/the-cisco-church/.env`, then
   `docker compose --env-file .env up -d --force-recreate`. A test text to
   210-422-0607 already arrived, so the number/carrier path works.
2. **Real-world test of the two email paths.** Simulated deliveries pass (15 for
   bulletin@, 26 for the inbox) but a real email through Mailgun has not yet been
   confirmed for either: (a) email the Oct 4 PDF to bulletin@theciscochurch.org
   from a staff address -> expect an "already published" reply; (b) email
   hello@theciscochurch.org from Gmail -> expect an inbox row, a text, and a
   working reply. Check `cisco_inbound_log` (bulletin) and `cisco_mail` (inbox).
3. **Cyndi's first real bulletin** (login `ciscochurchofchrist@outlook.com`,
   secretary). Her PDF has only been tested via Joe uploading it. Check her first
   email-in draft against the paper copy.
4. **Surveys / feedback forms** are still out of scope (CLAUDE.md). The mailbox
   exists so they can receive replies; building forms needs the fence updated first.
5. The Oct 11 bulletin is an unpublished draft Joe started.

Mailgun routes (account-level, prio): 0 Concan x2 (not ours), 1
`bulletin@theciscochurch.org` -> /api/inbound/bulletin, 5 `.*@theciscochurch.org`
-> /api/inbound/mail, 10 catch_all -> FiveSixteen n8n (not ours). Do not remove
Cisco's MX records — Mailgun receiving depends on them.

---

## Series (built 2026-10-05)

A series (`SeriesRef` in `lib/types.ts`, `holdSeries` in `lib/seed.ts`, table
`cisco_series` via migration 011) groups numbered lessons. Sermons carry `series`
+ `lesson_number`; standalone sermons have both null. A lesson with no art of its
own borrows its series' art. Shown as: homepage "SERIES · LESSON n OF N" line plus
a `SeriesStrip` of all lessons; sermon page eyebrow + strip; handout headers;
downloads card band; sermon cards. Lessons that are only a title + date
(`isAnnounced()` in `lib/series.ts` = past, or has teaser/summary) appear in the
strip but nowhere else and their page 404s. **Current series: Hold On to What Is
Good** — L1 The Jesus Test (Oct 4, full), L2 Ask Better Questions (Oct 11,
announced: slide + teaser), L3 With All His Might (Oct 18), L4 Hope For The
Family (Oct 25) = placeholders. Old URLs for L1 redirect (`next.config.ts`).
To add a lesson to a series: add a SermonDetail with `series: holdSeries` and the
next `lesson_number`; mirror in a migration (012 has the pattern).

## Weekly sermon intake (set up 2026-10-05)

Joe sends (Thu / early Fri): manuscript PDF, one title slide image, optional teaser,
nugget picks. Steps: (1) slide -> `public/sermons/<slug>/artwork.jpg` (sharp, 1600w);
(2) add a `SermonDetail` to `lib/seed.ts` — points (5ish, his language), `teaser`,
`nuggets` (3-4), `guide_questions` (5-6, DRAFTS for Joe to review), `sermon_date`;
(3) mirror in a numbered migration (see 011); (4) `npm run dev` then
`node scripts/build-handouts.mjs <slug>`; (5) tsc, screenshot, commit, deploy.
First one done: `the-jesus-test` (Lesson 1 "The Jesus Test", Oct 4 2026,
series continues Oct 11 Ask Better Questions / Oct 18 With All His Might / Oct 25
Hope For The Family). Its nuggets (4 of ~18 marked in the manuscript), points
(condensed from slides 02-10) and guide questions are MY picks — Joe to review.
Generated guide is used only when a sermon has no hand-made `guide_url`.

## Homepage sermon spotlight (2026-10-05 — not committed/deployed)

The "Recent lessons" grid is gone. Right under the service times, one
`SermonSpotlight` shows the next upcoming sermon, else the latest (see CLAUDE.md
homepage order). To feature a coming Sunday: add the sermon with its future
`sermon_date` + artwork. Downloads cards now show artwork on every lesson (the
Hard Truth card only looked "missing" because older cards had no image slot).

## Downloads page (built 2026-10-05 — NOT yet committed/deployed after the sermon-first rework)

`/downloads` is sermon-first: newest lesson featured (artwork + pieces), older
lessons below. Pieces per sermon: reflection guide (existing PDF), recap, gold
nuggets, notes page. Recap/notes/nuggets are generated: layouts in
`components/downloads/Handouts.tsx`, route `/downloads/[slug]/[piece]` (View /
Print / Download PDF), PDFs built by `node scripts/build-handouts.mjs <slug>`
into `public/downloads/<slug>/` (both seeded sermons built). Data in
`lib/downloads.ts`; `nuggets text[]` added to sermons (seed + migration 010,
not applied — nothing in the DB is applied for sermons yet).
**The nuggets for both sermons are DRAFTS pulled from lines in Joe's outline
text — replace with his own picks.** Weekly flow: outline final by Thursday →
update `lib/seed.ts` → rebuild PDFs → commit/deploy Friday. Nav + footer links
added; header nav wraps to its own row on mobile. Not built: filtering by kind,
a videos page (planned; will cross-link).

## Bulletin + staff login (built 2026-10-01 — NOT yet deployed/committed)

Joe asked for an online bulletin to replace the printed one, plus logins so he
and the secretary (Cyndi Kitchens) can maintain it. Full design + rules are in
CLAUDE.md → "Bulletin + staff area". State at end of session:

- Code complete and type-clean; 37-check end-to-end test passed against the
  real shared Supabase (guards, role limits, conflict 409, publish, carry-over,
  anon can't read drafts/roster/write). Test accounts were deleted.
- **Done on the droplet:** `007_bulletin.sql` applied; `cisco` added to
  `PGRST_DB_SCHEMAS`; `theciscochurch.org` (+www) added to
  `ADDITIONAL_REDIRECT_URLS`; rest + auth recreated; `cisco` app added to the
  shared auth-mailer and rebuilt (sender `no-reply@theciscochurch.org`; the domain was added to Mailgun 2026-10-01 and needs its DNS records verified before emails send). Backups: `/root/supabase/docker/.env.bak.2026-10-01-cisco`,
  `/root/apps/auth-mailer/*.bak-20261001-cisco`.
- **Local `.env.local`** now holds the Supabase URL/anon/service keys (backup
  `.env.local.bak-bulletin`). The local dev server therefore talks to the REAL
  shared database.
- **To go live:** commit + push; add `NEXT_PUBLIC_SUPABASE_URL`,
  `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` to
  `/root/the-cisco-church/.env`; rebuild (the NEXT_PUBLIC values are build
  args); `node scripts/add-staff.mjs <joe's email> admin "Joe"`; then sign in
  on production to verify the real emailed link (the one thing that can't be
  tested locally).
- With Supabase connected, decks/sermons still fall back to seed data because
  001–006 are unapplied — slides keep working from process memory as before.
- Open: optional article
  image upload (needs a storage bucket + policies); announcements don't
  auto-expire (staff remove them); `site.email` now set from the bulletin.

## Bulletin PDF import (built + verified 2026-10-01 — live)

Secretary uploads her finished paper bulletin as a PDF → Claude reads it →
draft bulletin for that Sunday → she/Joe checks and publishes. Needs
`ANTHROPIC_API_KEY` (set on the droplet and in `.env.local`; the key must be
created INSIDE a console workspace — an unscoped key 400s with "not scoped to a
workspace"). Verified against the real API on the Oct 4 PDF: ~24s, date and
order of service identical to the hand-typed copy, article identical to the
character; it also caught a name I had mistyped ("Joy Davies"). Save/replace/
refuse paths tested against the DB. Not yet exercised: a bulletin exported by the
secretary's own software (Word/Publisher) — first real upload from her is the
true test; always read the draft against the paper copy.

## Where things stand

**Everything is committed, deployed, and live at https://theciscochurch.org.**
Working tree clean; the droplet is running the same commit. No pending or
half-finished work.

**2026-09-28 session:** built the hero video reel (see its own section
below) and fixed two things Joe flagged: Wednesday night was showing a
single wrong 7:00 PM slot (now Meal 5:30 / Bible Study 6:00 in
`lib/site.ts`), and the hero's "Worship that lifts" line overclaimed where
the service actually is — reworded to Joe's own framing, "We're building a
new worship experience that lifts... Come grow with us."

- Next.js 16 (App Router) + Tailwind v4 + TypeScript, container `cisco-church`
  on the droplet (`ssh droplet`), repo `/root/the-cisco-church`, external `web`
  network, host port **3060**, Caddy proxies `theciscochurch.org → :3060`.
- Deploy: `cd /root/the-cisco-church && git pull && docker compose --env-file .env up -d --build`
- GitHub: https://github.com/joe203/the-cisco-church (private).
- **PRESENTER_KEY: `1701`** — one key for ALL decks (single site-wide env var,
  not per-deck). Same value locally and in production.
- Controller route is **`/slides/[deck]/controls`** (renamed from `/present`
  2026-08-16; the old path 308-redirects so bookmarks still work).
- Data still comes from bundled seed data (`lib/seed.ts`); Supabase is written
  but deliberately NOT connected yet.

## Homepage hero — "glass diagonal" + Joe's edited video (2026-10-02)

Replaced the 2026-09-28 rotating reel (7 short clips/stills) with **one
video Joe edits himself** (`video_v2/website_hero_clip_v5.mp4`, ~28s) that
loops behind the hero. Joe picked this layout from three trial versions
(wide diagonal / glass diagonal / framed 16:9 card).

**Layout (`components/sections/Hero.tsx`):**
- One continuous section from the top edge. On `/` the site header floats
  over the hero (transparent, white type, full-bleed gutters) — see
  `SiteHeader.tsx` (`usePathname() === "/"`). Every other page keeps the
  light Cloud bar. Joe: the old light bar "didn't go with the page".
- Desktop: the video runs **full-bleed behind everything**; the diagonal
  teal field is a **translucent pane (opacity 0.9)** over it, edged by a
  thin marigold line. Pane top edge at 54vw, bottom at 36vw (moved left
  twice at Joe's request so the clear window holds the speaker). The
  headline runs from a 48px left margin and its last line ("IN CISCO.",
  outlined) crosses the line onto the footage — intended.
- Headline size `clamp(3rem, min(8.4vw, 12vh), 7.4rem)` — the vh cap keeps
  the CTA above the fold on 1280×720 laptops.
- Mobile / reduced motion: no video at all; solid teal pane, trail photo
  slants in below (unchanged behaviour).

**Video framing rules (learned over v2–v5):**
- Only ~the right 40% of the frame is the clear window; the rest shows
  dimmed through the teal. Subjects and anything readable go right of the
  line; the left must still be REAL footage — flat black fill shows
  through the glass as a "chopped" block (v4's problem).
- Joe has an overlay for his editor: `video_v2/hero-glass-guide.png`
  (1920×1080, gold line = the diagonal at 1440×900, the tightest common
  desktop ratio). Regenerate it if the diagonal moves.
- No burned-in captions — the headline already carries the message, and
  captions get cut by the line.

**v6 (2026-12-18) — people-first, refreshed every 4–6 weeks.** ~22.6s, built
by Claude from `photos_v3/` (s'mores night, caroling) + kept v5 shots. No
building, no Lord's Supper (Joe: stale). Device: upright phone footage sits in a
**gold-edged panel** (4px `#F7BB50`) in the clear window, over a blurred copy of
the same shot; panel top stays below the nav (y ≥ 92 of 1080), 48px from the
right edge. Slow motion (0.5x, motion-interpolated) on faces/expressions; the
last shot crossfades into a copy of the first so the loop is invisible. The
recipe is `video_v2/build_hero_v6.sh` (HEIC photos converted with pillow-heif
first). Master: `video_v2/website_hero_clip_v6.mp4`.

**Swapping in a new edit:** Joe drops `video_v2/website_hero_clip_vN.mp4`, then
```
ffmpeg -i video_v2/website_hero_clip_vN.mp4 -an -c:v libx264 -preset slow \
  -crf 28 -pix_fmt yuv420p -movflags +faststart public/videos/hero/hero-reel-vN.mp4
ffmpeg -ss 2.5 -i video_v2/website_hero_clip_vN.mp4 -frames:v 1 -q:v 5 \
  public/videos/hero/hero-reel-vN-poster.jpg
```
Keep full 1080p (1280-wide looked soft stretched full-bleed; ~4.7MB for
28s, desktop-only). Point `lib/heroMedia.ts` at the new file, delete the old
one, screenshot several timestamps by pausing the `<video>` and setting
`currentTime` in puppeteer (far more reliable than timing a live loop).
`HeroReel.tsx` still supports a multi-item rotation (a single entry loops
natively), so going back to a clip/still reel needs no code change.

## What's live

**Site:** homepage (hero → service band → welcome → recent sermons → footer),
`/sermons` archive, `/sermons/[slug]` sermon pages — all in the light
"Texas morning" palette (teal / coral / marigold on warm white).

**Sermons (2)** — both real, with artwork, reflection-guide PDFs, YouTube
links, 5 outline-based points each, and image slide decks:
- `the-bag-of-seeds` — Matthew 13:1–23, 2026-07-26, **is_featured: true**
- `the-hard-truth-about-the-kingdom` — Matthew 25:14–30, 2026-07-19

**Slide decks (5)** at `/slides/[deck]` + `/slides/[deck]/controls`:
| Deck slug | Type | Notes |
|---|---|---|
| `the-obvious` | Composed HTML, 23 slides | The reference build — see design system below |
| `knowledge` | 8 supplied images | Joe's finished artwork; outline text read off the images |
| `the-bag-of-seeds` | 7 images | Attached to its sermon page |
| `the-hard-truth` | 7 images | Attached to its sermon page |
| `open-water-faith` | Composed HTML, 40 slides | Video-loop backgrounds; standalone, no sermon page |

Joe preached with `the-obvious` and reported it worked: *"pretty decent…
good for the first trial."*

**Preaching sheets** — a new, separate thing from the slide decks (added
2026-09-12). Joe writes these by hand as one self-contained HTML file: a
keyboard prompter that highlights one block at a time so he can keep his
place while preaching. They are **static files in `public/preach/`**, served
by a rewrite in `next.config.ts` (`/preach/:sheet` → `/preach/:sheet.html`)
so the URL is short enough to type on a strange computer. They are NOT Next
pages — no layout, no `globals.css`, no shared tokens. Leave them that way.

| Sheet | URL | Sermon |
|---|---|---|
| `new-life` | `/preach/new-life` | Make Room for a New Life — The New Thing series, Sept 13 |

`new-life` notes: all scripture is **NIV** (Biblica credit line at the foot,
required for quotation); 29 slide cues map every one of the 34 slides in
Joe's PowerPoint deck. A cue block turns **cyan** instead of the usual gold
and carries a `Slide n` margin tag — that colour change is Joe's signal to
click his clicker. Labels beginning `+` mark build slides that add a line to
the previous slide rather than replacing it. Marked up with
`data-slide` / `data-slidelabel` on `.step` elements; the CSS and the badge
in the control bar read those attributes, so re-mapping is an attribute edit.

Every sheet is `noindex, nofollow` and nothing links to it. These are Joe's
working notes, not visitor content — do not surface them in nav or sitemaps.
**Edit `public/preach/*.html` directly**; it is the source of truth (the
original drafts live in the gitignored `incoming/`, which is not deployed).

---

## The slide design system (HARD-WON — do not relitigate)

These rules came from several rounds of Joe rejecting work. Follow them.

1. **Slides are ANCHORS, not captions.** One slide per movement-beat, holding
   for minutes. A slide that changes every time the preacher makes a point is
   a distraction and Joe will reject it. ~20 slides for a 35–40 min sermon.
2. **One background for the whole deck.** No color changes mid-sermon — they
   make the room wonder what's happening. Title artwork opens and closes;
   every content slide sits on the same ground.
3. **Two type families maximum, taken from the sermon's own title artwork.**
   Joe notices font variation immediately and dislikes it. For `the-obvious`:
   **Archivo** (heavy caps display + spaced labels) + **Newsreader**
   (statements, questions, scripture). Loaded in `app/layout.tsx`.
   - **Never a slab serif** (Ultra was rejected: "looks Western").
4. **Nothing smaller than ~44px at 1080p** — must read from the back row.
5. **Fade transitions** between slides (View Transitions cross-fade, 0.55s).
6. **The controller carries the speaker's ENTIRE outline, verbatim** — it
   replaces his printed manuscript. Never paraphrase it down.
7. Ambient motion is allowed only if it's nearly invisible (the breathing
   hairline `.ambient-rule`, the 36s `drift` Ken Burns).

**Slide type classes** (`app/slides/slides.css`, `.panel` scope):
`.mega` (Archivo 900 caps punch) · `.statement` (Newsreader 600) ·
`.question` (Newsreader italic) · `.scripture` (passages) · `.kicker` /
`.badge` (spaced caps labels) · `.rows` (litany table) · `.nums` (numbered
challenge) · `.fill.parchment` (the procedural vintage ground).
Staged reveal: `class="stage" data-stage="2"` lands ~2.8s later — ONE click.

**Review workflow:** `node scripts/render-deck.mjs <deck-slug>` renders every
slide to `slide_review/<slug>/*.png` (gitignored) for Joe to inspect or drag
into Claude Desktop. Requires the dev server running.

---

## How to add a sermon (the next task)

A sermon on the homepage is separate from a slide deck. Homepage cards come
from `getRecentSermons()` → `seedSermons` in `lib/seed.ts`.

1. **Assets** → `public/sermons/<slug>/`: `artwork.jpg` (16:9, sharp → 1600w),
   `reflection-guide.pdf`, and `slides/NN.jpg` if there's a deck (1920w).
   Convert with a sharp script; source material goes in `past_sermons/<name>/`
   (gitignored — heavy).
2. **`lib/seed.ts`** — add a `SermonDetail` to `seedSermons`. Fields that
   matter: `slug`, `title`, `thesis`, `scripture_ref`, `scripture_text`,
   `sermon_date` (ISO), `artwork_url`, `summary`, `youtube_url`, `guide_url`,
   `is_featured`, `deck_slug`, `points[]` (5, drawn from Joe's real outline —
   his own language, slide taglines as labels).
   - **Set `is_featured: true` on the new one and false on `bagOfSeeds`**, or
     leave all false and let newest-by-date win. Never hardcode elsewhere.
3. **Deck (optional)** — add a `SeedSlideInput[]` and register it in
   `seedDecks` via `buildDeck(...)`.
4. **Mirror into SQL** — `supabase/migrations/002_seed.sql` for the sermon
   rows; for decks run `node scripts/export-deck-sql.mjs <slug> <uuid>` into a
   new numbered migration. Keep seed.ts and SQL identical.
5. Verify: `npx tsc --noEmit`, screenshot the homepage + `/sermons/<slug>`,
   confirm the guide PDF serves 200. Then commit, push, deploy.

Existing migrations: 001 init, 002 seed, 003 presentation, 004 open water,
005 the obvious, 006 knowledge.

---

## Still wanted from Joe (not blocking)

- Speaker photo + preferred bio (section renders text-only by design now).
- Contact email, Facebook / YouTube channel links (`lib/site.ts`, null = hidden).
- Favicon + OG image design.
- A real worship photo for the hero, and an exterior/building shot.

## Deliberately deferred

- **Supabase.** Migrations are written and idempotent but NOT applied. Steps:
  apply via `docker exec -i supabase-db psql -U supabase_admin -d postgres <
  file.sql`; add `cisco` to `PGRST_DB_SCHEMAS` in the Supabase docker `.env` +
  recreate PostgREST; set `NEXT_PUBLIC_SUPABASE_URL/ANON_KEY` +
  `SUPABASE_SERVICE_ROLE_KEY` in the droplet `.env`; rebuild; run the
  RLS/notes/realtime checks in `supabase/migrations/README.md`. Schema is
  `cisco`, tables `cisco_`-prefixed, clients pass `db: { schema: "cisco" }`.
  Until then, deck state lives in the state route's process memory and
  tablet→projector sync works through the 2s poll (verified live).
- **HyperFrames / animated slide visuals.** Discussed repeatedly, never used.
  Joe's actual ask is "find a tool that makes slides genuinely engaging" — the
  tool choice is ours. The background system already accepts rendered mp4
  loops (`cisco_decks.metadata->backgrounds`), so animated moments can drop in
  per slide whenever we build them.

## Gotchas

- **No `n8n_default` network on this droplet.** External `web` network; Caddy
  proxies to `localhost:3060`.
- Changing `public/images/` requires clearing `.next/cache/images` or Next
  serves the stale optimized copy.
- Lockfile pins `@emnapi/runtime` + `@emnapi/core` as devDependencies (Windows
  npm omits them; `npm ci` then fails on Linux). Docker base is node:24-alpine.
- `sharp` can't be imported from the scratchpad — import it by absolute path:
  `node_modules/sharp/dist/index.mjs`.
- `scripts/render-deck.mjs` waits for the slide to commit before checking for
  staged elements; don't "optimize" that wait away or staged slides shoot early.
- The screen swallows View Transition `AbortError` on purpose (advancing
  mid-fade skips the transition — expected, not a bug).
- `next dev` appends a self-managing `nextjs-agent-rules` block to CLAUDE.md —
  leave it alone.
- **The dev server from the last session is stopped.** Start a fresh one with
  `npm run dev` (binds :3000) before screenshotting or rendering decks.
- Source folders `past_sermons/`, `presentation_module/`, `knowledge_slides/`,
  `sample_slides/`, `slide_review/` are gitignored (heavy / local-only).
