import type { Deck, DeckState, Sermon, SermonDetail, SeriesRef, SlideWithNotes, Speaker } from "./types";

/**
 * Bundled fallback data, mirroring supabase/migrations/002_seed.sql.
 * Used whenever Supabase env vars are absent or a query fails — the site
 * must never render empty because the database is unreachable.
 *
 * Both sermons are REAL (assets supplied by Joe in past_sermons/, served
 * from public/sermons/[slug]/). Dates confirmed by Joe 2026-08-15.
 */

const joe: Speaker = {
  id: "seed-speaker-joe",
  slug: "joe-cabrera",
  name: "Joe Cabrera",
  photo_url: null,
  tags: ["Minister", "Educator", "Consultant"],
  // TODO(Joe): replace with your preferred bio when sermon assets arrive.
  bio: "Joe is the minister of the Cisco congregation. He spent almost 30 years in education as a teacher and administrator, and has been involved in ministry for even longer.",
};

const hardTruth: SermonDetail = {
  id: "seed-sermon-1",
  slug: "the-hard-truth-about-the-kingdom",
  title: "The Hard Truth About the Kingdom",
  thesis: "God celebrates faithfulness.",
  teaser: null,
  scripture_ref: "Matthew 25:14–30",
  scripture_text:
    "“Well done, good and faithful servant. You have been faithful over a little; I will set you over much. Enter into the joy of your master.”",
  sermon_date: "2026-07-19",
  artwork_url: "/sermons/the-hard-truth-about-the-kingdom/artwork.jpg",
  summary:
    "Jesus told a story about a master, three servants, and a long absence — and it does not end the way we would write it. The parable of the talents is warm to the workers and unsparing to the fearful, and it asks a question most of us would rather not sit with: what did you do with what you were given? This lesson walks through each servant and lands on five hard truths about how the Kingdom actually works.",
  youtube_url: "https://youtu.be/BrBm6-QasUo",
  podcast_url: null,
  guide_url: "/downloads/the-hard-truth-about-the-kingdom/guide.pdf",
  pdf_url: null,
  // Drafted from lines already in Joe's outline — swap in his own picks.
  nuggets: [
    "God celebrates faithfulness.",
    "Talent is meant to be used, not admired.",
    "Fear stops the flow of faith.",
  ],
  guide_questions: [
    "What part of today's message challenged you the most?",
    "Where might God be inviting you to grow instead of simply staying comfortable?",
    "What opportunity may already be in front of you that you've overlooked because it seems too difficult, unfamiliar, or risky?",
    "When was the last time God asked you to learn something new, try something new, or trust Him in a new way?",
    "If following Christ only confirms what you've always believed and always done, is it possible God is inviting you to take a new step of faith? What might that step be?",
    "How can I connect to what God is already doing so that the talents He has entrusted to me can accomplish His purpose in His Kingdom?",
  ],
  series: null,
  lesson_number: null,
  is_featured: false,
  deck_slug: "the-hard-truth",
  speaker: joe,
  // Points drawn from Joe's sermon outline (past_sermons/the_hard_truth/).
  points: [
    {
      position: 1,
      title: "The Kingdom Comes First",
      label: "Matthew 6:33",
      body: "If you don't get the Kingdom right, you don't get Jesus right. The Kingdom wasn't a side topic for Jesus — it was His central message, the thread that tied all of His teaching together. That's why He said it must come first: \"Seek first the Kingdom of God.\"",
    },
    {
      position: 2,
      title: "The Five-Talented Servant",
      label: "Five Talents",
      body: "When he received the five talents, he knew the expectation — a huge problem to solve, no experience, new things to learn. However he learned, the knowledge became a process, the process became a habit, and when it came time to take action, he did. God celebrates trust.",
    },
    {
      position: 3,
      title: "The Two-Talented Servant",
      label: "Two Talents",
      body: "He could have complained — \"Why did he get five and I only got two?\" Instead, he put his talents to work. The Kingdom is not built on comparison. It is built on faithfulness with what you have been uniquely given.",
    },
    {
      position: 4,
      title: "The One-Talented Servant",
      label: "One Talent",
      body: "The Bible tells us exactly what he was thinking: he was afraid. He buried the talent, protected it, and completely failed to use it. Fear stops the flow of faith — and it kept him from ever discovering what faith could have accomplished.",
    },
    {
      position: 5,
      title: "Five Hard Truths",
      label: "The Reckoning",
      body: "Everyone has talent. Time is an opportunity — you're on the clock. Talent is meant to be used, not admired. Results matter, because accountability is real. And talents increase only when you use them.",
    },
  ],
};

const bagOfSeeds: SermonDetail = {
  id: "seed-sermon-2",
  slug: "the-bag-of-seeds",
  title: "The Bag of Seeds",
  thesis: "What are you carrying — and what will you plant?",
  teaser: null,
  scripture_ref: "Matthew 13:1–23",
  scripture_text: "“A sower went out to sow… He who has ears, let him hear.”",
  sermon_date: "2026-07-26",
  artwork_url: "/sermons/the-bag-of-seeds/artwork.jpg",
  summary:
    "Jesus sat down by the sea and told a story about a sower who scattered seed everywhere he went — on the path, in the rocks, among the thorns, and into good soil. The seed is God's Word. The soil is our heart. The harvest is changed lives. And the question the parable keeps asking is the one this lesson sits with: what's still in your bag, what keeps it closed, and who is ready for what you're carrying? Growing the seed is God's work. Emptying the bag is ours.",
  youtube_url: "https://youtu.be/q1ILOtr_yAM",
  podcast_url: null,
  guide_url: "/downloads/the-bag-of-seeds/guide.pdf",
  pdf_url: null,
  // Drafted from lines already in Joe's outline — swap in his own picks.
  nuggets: [
    "God doesn't measure the bag. He watches what leaves it.",
    "Emptying the bag is ours. Growing the seed is God's.",
    "Your legacy is in the seed you sow.",
  ],
  guide_questions: [
    "If you emptied your bag today, what would surprise you about what's inside?",
    "Is there a moment you can remember when you had the seed in your hand and chose not to plant it? What made you hold on?",
    "Who sowed into you — someone whose seed is still growing, who may never have seen the harvest?",
    "What keeps your bag closed: fear, comparison, “too busy,” or something quieter you haven't named?",
    "Who is one person, right now, whose heart may be ready for what you're carrying?",
    "What's one seed worth planting that you may never live to see grow?",
  ],
  series: null,
  lesson_number: null,
  is_featured: true,
  deck_slug: "the-bag-of-seeds",
  speaker: joe,
  // Points drawn from Joe's sermon outline (past_sermons/the_bag_of_seeds/).
  points: [
    {
      position: 1,
      title: "Every Believer Carries a Bag",
      label: "On Purpose",
      body: "The farmer in Jesus' parable scatters his seed everywhere — he never sends soil samples to the lab. God has been filling your bag your whole life. He doesn't consult your past to determine your future; He gives your past a new purpose. God doesn't measure the bag. He watches what leaves it.",
    },
    {
      position: 2,
      title: "The Bag Was Never Meant to Stay Full",
      label: "Empty the Bag",
      body: "Seed has one purpose: to leave the bag and be planted. A farmer is measured by what he plants, not by what he owns — and sowing is intentional; no field was ever planted by accident. The rich fool built a bigger barn. Barnabas kept emptying his hands.",
    },
    {
      position: 3,
      title: "Every Generation Has a Bag",
      label: "One Courageous Yes",
      body: "\"I don't know enough.\" \"I'm too busy.\" \"My time has passed.\" Every generation has its own excuse — and every excuse keeps the seed in the bag. Every Kingdom conversation begins with one courageous yes.",
    },
    {
      position: 4,
      title: "Emptying Is Our Job. Growing Is God's.",
      label: "We Plant. God Grows.",
      body: "The sower never makes a single seed grow — that was never his job. Paul plants, Apollos waters, God gives the increase. Our assignment isn't to change hearts. Our job is to scatter the seed. We have the easy job.",
    },
    {
      position: 5,
      title: "Some Seeds Won't Grow Until After You're Gone",
      label: "Sow Today. Change Tomorrow.",
      body: "That's not failure — that's seed growing when it's ready. Who sowed into you? Someone whose seed is still growing, who may never have seen the harvest. The most powerful seeds you sow will yield their harvest in your absence. Your legacy is in the seed you sow.",
    },
  ],
};


// October 2026 series on 1 Thessalonians 5:21–22. The series artwork is the
// slide Joe supplied for the series; each lesson can add its own.
const holdSeries: SeriesRef = {
  slug: "hold-on-to-what-is-good",
  title: "Hold On to What Is Good",
  scripture_ref: "1 Thessalonians 5:21–22",
  tagline: "Open to every good gift. Anchored in Christ.",
  artwork_url: "/series/hold-on-to-what-is-good/artwork.jpg",
};

// Lesson 1 — content drawn from Joe's manuscript (What_Is_Good_lsn_1_fnl.pdf);
// the reflection questions are drafts.
const theJesusTest: SermonDetail = {
  id: "seed-sermon-3",
  slug: "the-jesus-test",
  title: "The Jesus Test",
  thesis: null,
  teaser:
    "We live in a world filled with voices telling us what to believe, who to trust, and what is true. But that challenge isn’t new. God’s people have always lived among competing voices.\n\nIn The Jesus Test, we look at how Paul entered a world full of different beliefs without running from the conversation—and without accepting everything he heard. His example gives us a better way: keep Jesus at the center, test what we hear, and hold on to what is good.\n\nThe voices have changed. The challenge has not.",
  scripture_ref: "1 Thessalonians 5:21–22",
  scripture_text: "“…test them all; hold on to what is good, reject every kind of evil.”",
  sermon_date: "2026-10-04",
  artwork_url: null,
  summary:
    "The voices have changed; the challenge has not. From Abraham to Daniel to Paul in Athens, God’s people have always lived among competing voices — and ours now fit in a pocket. This first lesson in the series follows Paul into a city full of idols and ideas: he didn’t run, and he didn’t accept everything. He listened, recognized what was true, tested it, and brought the conversation to Jesus.",
  youtube_url: null,
  podcast_url: null,
  guide_url: null,
  pdf_url: null,
  nuggets: [
    "God doesn’t tell us to be afraid of everything we hear. He tells us to test it.",
    "Religion often begins with humanity reaching upward. The Gospel begins with God reaching downward.",
    "Paul didn’t run from the voices. He brought Jesus into the conversation.",
    "If Jesus is firmly at the center, we don’t have to be afraid of the noise around us.",
  ],
  guide_questions: [
    "Where do you hear the most competing voices about God and faith right now — screens, friends, family? Which ones get most of your attention?",
    "Every culture asks, “How do I reach God?” Where do you catch yourself acting as if the answer is something you have to earn? Read John 1:14 and Philippians 2:5–8: what does it mean to you that God came looking for you?",
    "Read Acts 17:16–34. Paul observed, listened, reasoned, and engaged. Which of those is hardest for you when you meet a belief you disagree with?",
    "Read 1 John 4:1–3 and 1 Corinthians 15:3–4. When you hear something new about faith, how could you use the three questions: What does it say about Jesus? Does it lead me toward following Jesus? Does it line up with what Jesus taught?",
    "Is there something good you’ve been slow to receive — a song, a book, a teacher, a conversation — because of who it came from? What would it look like to test it instead of dismissing it?",
    "“Embrace the greater. Talk through the lesser.” What belongs at the center of your life this week, and what has been crowding it?",
  ],
  series: holdSeries,
  lesson_number: 1,
  is_featured: false,
  deck_slug: "the-jesus-test",
  speaker: joe,
  points: [
    {
      position: 1,
      title: "Every Religion Asks: How Do I Reach God?",
      label: "The System",
      body: "Human beings have always been searching — Who is God? Why am I here? What happens when I die? How do I get to God? The answers have produced systems: meditation, discipline, ritual, pilgrimage, moral achievement, enlightenment. Not mocking any of them. People are searching. Three out of four people on earth identify with some religion — the search is as alive today as it was in ancient Athens, where Paul preached (Acts 17).",
    },
    {
      position: 2,
      title: "The Gospel Begins With God’s Love",
      label: "The Savior",
      body: "Before the Gospel tells us what we must do, it tells us what God has done. He came toward us because He loves us. The story of salvation begins not with humanity searching for God, but with a God whose love moves Him toward His creation — the Word became flesh and made His dwelling among us. At the center of Christianity is not a man climbing a throne. It is God stepping down from one.",
    },
    {
      position: 3,
      title: "Paul Didn’t Run From the Voices",
      label: "Acts 17:16–34",
      body: "God’s people have never lived in a world with only one voice — Abraham, Moses, Daniel, Jesus, Paul. Paul’s story is told in Acts 17:16–34. He walked into Athens, the great Greek city, full of idols and the latest ideas — and he observed, listened, reasoned, and engaged. He quoted their poets without accepting their whole worldview. He listened, recognized, tested, and redirected — and brought the conversation to Jesus.",
    },
    {
      position: 4,
      title: "Jesus Must Remain at the Center",
      label: "The Jesus Test",
      body: "Paul’s Athens was a city full of competing voices. Ours fits in our pocket — YouTube, Facebook, TikTok, podcasts, and more, all on one phone. We don’t suffer from a lack of information; we suffer from an abundance of voices. Tradition, culture, teachers, experience, and opinion can’t be the center. John doesn’t say believe every voice — and he doesn’t say be afraid of every voice. He says, “test the spirits” (1 John 4:1–3). And the test always comes back to Jesus: he must remain at the center.",
    },
    {
      position: 5,
      title: "Test It. Keep What Is Good. Leave What Isn’t.",
      label: "1 Thessalonians 5:21–22",
      body: "A critical spirit listens for what to reject. A discerning spirit listens carefully enough to recognize what is true. We don’t have to surrender our convictions in order to listen, and we don’t have to reject a person in order to disagree with them. Embrace the greater. Talk through the lesser. Jesus belongs at the center.",
    },
  ],
};

// Lesson 2 — announced (slide + teaser); content arrives with the manuscript.
const askBetterQuestions: SermonDetail = {
  id: "seed-sermon-4",
  slug: "ask-better-questions",
  title: "Ask Better Questions",
  thesis: null,
  teaser:
    "Sometimes the things we question most quickly are the things that are unfamiliar. But what about the things we’ve never thought to question at all?\n\nFaith doesn’t have to be afraid of honest questions. In fact, sometimes a better question can help us see Scripture—and even our own familiar ways of doing things—with fresh eyes.\n\nThis week, we’ll discover how a faith firmly anchored in Christ can be curious enough to listen, humble enough to examine, and courageous enough to ask:\n\nIs this what Scripture actually says—or simply what I’ve always assumed?",
  scripture_ref: "Proverbs 18:15",
  scripture_text: "“The heart of the discerning acquires knowledge, for the ears of the wise seek it out.”",
  sermon_date: "2026-10-11",
  artwork_url: "/sermons/ask-better-questions/artwork.jpg",
  summary:
    "Kids go through a phase of asking why, how, and what — and somewhere along the way many of us stop. But much of what we enjoy exists because someone before us dared to ask a better question: penicillin, gravity, relativity. Proverbs 18:15 says the heart of the discerning acquires knowledge, and the ears of the wise seek it out. The posture of wisdom is not “Let me find what is wrong with this,” but “Let me understand this better.” The Bereans of Acts 17:11 were open enough to listen and grounded enough to examine, and Scripture calls them noble for it. A faith that welcomes questions isn’t weaker. Ask better questions, ask deeper questions, seek to understand — because questions lead to conversations, to investigating, to sharing, and someone in the kingdom gets blessed.",
  youtube_url: null,
  podcast_url: null,
  guide_url: null,
  pdf_url: null,
  nuggets: [
    "Wisdom is curious before it is critical.",
    "The posture of wisdom is not, “Let me find what is wrong with this.” It is, “Let me understand this better.”",
    "They were open enough to listen and grounded enough to examine.",
    "A faith that welcomes questions isn’t weaker.",
  ],
  guide_questions: [
    "Think of a question someone once asked you — a child, a teacher, a friend — that changed how you saw something. What made it a better question than the ones you’d been asking?",
    "Read Proverbs 18:15. When you meet an idea or a teaching that is unfamiliar, which comes first for you: “Let me find what is wrong with this,” or “Let me understand this better”? What shapes that reaction?",
    "Read Matthew 6:33. Think of a time you wanted something so much that you kept looking until you found it. How strong is that wanting when it comes to seeking God’s kingdom first?",
    "Read Acts 17:10–12. The Bereans were open enough to listen and grounded enough to examine. Which of those two comes more naturally to you, and which takes more effort?",
    "Is there a question about your faith — or about something you’ve always simply assumed — that you have been hesitant to ask out loud? Who could you ask?",
    "Ask better questions. Ask deeper questions. Seek to understand. Which one will you practice this week, and with whom could that become a conversation?",
  ],
  series: holdSeries,
  lesson_number: 2,
  is_featured: false,
  deck_slug: "ask-better-questions",
  speaker: joe,
  points: [
    {
      position: 1,
      title: "Aren’t You Glad Someone Asked a Better Question?",
      label: "Curiosity",
      body: "Kids go through a phase of asking why, how, what. And much of what we enjoy exists because someone dared to ask a better question. Alexander Fleming noticed that mold had killed bacteria in one of his cultures and, instead of discarding it, investigated — penicillin. Isaac Newton wondered why an apple always fell straight toward the Earth — the start of gravity. Albert Einstein imagined traveling alongside a beam of light and questioned the assumptions about space and time.",
    },
    {
      position: 2,
      title: "Wisdom Is Curious Before It Is Critical",
      label: "Proverbs 18:15",
      body: "The posture of wisdom is not, “Let me find what is wrong with this.” It is, “Let me understand this better.” Wisdom begins by asking, “What can I learn?”",
    },
    {
      position: 3,
      title: "People Find What They Really Seek",
      label: "Matthew 6:33",
      body: "Jesus says to seek first the kingdom of God. The Spanish word is buscar — not a casual glance, but really going after something because you want to find it. When Dad sent me to the tool shed for the garden hoe, I wasn’t motivated. I didn’t want to pull weeds, so I wasn’t likely to find it. My sister was different with the Christmas presents. She wanted so badly to know what was inside that she kept looking until she found out. The difference wasn’t the searching — it was the wanting. Whoever really wants to find something seeks it out, and finds it. A person who wants to seek first the kingdom will find it. God will make sure of that.",
    },
    {
      position: 4,
      title: "The Bereans: Open Enough to Listen, Grounded Enough to Examine",
      label: "Acts 17:11",
      body: "They received the message with great eagerness and examined the Scriptures every day to see if what Paul said was true. Questioning the preacher was called noble, and nobody in that church got lectured for asking. These Jews stood out because other Jews were not like this. A faith that welcomes questions isn’t weaker — it’s Berean.",
    },
    {
      position: 5,
      title: "Questions Lead Somewhere",
      label: "Your Turn",
      body: "Ask better questions. Ask deeper questions. Seek to understand. Questions lead to conversations, to investigating, to sharing — and someone in the kingdom gets blessed.",
    },
  ],
};

/** Placeholder lessons: title + date only, so the series shows its whole run. */
function upcomingLesson(id: number, slug: string, title: string, date: string, lesson: number): SermonDetail {
  return {
    ...askBetterQuestions,
    id: `seed-sermon-${id}`,
    slug,
    title,
    thesis: null,
    teaser: null,
    scripture_ref: null,
    scripture_text: null,
    sermon_date: date,
    artwork_url: null,
    summary: null,
    nuggets: [],
    guide_questions: [],
    deck_slug: null,
    points: [],
    lesson_number: lesson,
  };
}

const withAllHisMight: SermonDetail = {
  ...upcomingLesson(5, "with-all-his-might", "With All His Might", "2026-10-18", 3),
  teaser:
    "When was the last time worship filled your heart so completely that you couldn’t help but express it?\n\nDavid worshiped before the Lord with all his might. His praise was joyful, expressive, and deeply personal. And in the New Testament, Paul encourages believers to be filled with the Spirit, singing and making melody in their hearts to the Lord.\n\nBut somewhere along the way, can worship become more about what we’re accustomed to than what we’re experiencing in our hearts?\n\nThis Sunday, we’ll explore what Scripture teaches about heartfelt worship, the joy of praising God, and learning to appreciate expressions of faith that may be different from our own.\n\nWhat if the question isn’t whether someone worships like we do, but whether their worship is drawing them closer to God?",
  scripture_ref: "2 Samuel 6:14 · Ephesians 5:18–20",
  scripture_text: "“And David danced before the Lord with all his might.”",
  artwork_url: "/sermons/with-all-his-might/artwork.jpg",
  summary:
    "Everything we receive as good for our lives must point to Jesus, and spiritual growth is learning to make choices that continually move us closer to him. But when we lose sight of the purpose, we begin protecting the routine — and how we worship can become more important than Who we worship. In 2 Samuel 6, David and all Israel celebrated with all their might as God’s presence came home. His worship was expressive, but it was never aimless; its center was God. The Psalms invite the same joy, and Paul, steeped in the Psalms, tells the Ephesians to be filled with the Spirit, speaking to one another in psalms, hymns, and spiritual songs. Paul doesn’t tell believers to suppress their joy. He tells them what should fill their hearts. Some of us are naturally expressive and others are more reserved, but everyone has something to celebrate when they recognize God’s goodness — because heaven knows how to celebrate what is good.",
  nuggets: [
    "Nobody has to teach us how to celebrate something that truly matters to us.",
    "David’s worship was expressive, but it wasn’t aimless. His celebration had a center — and that center was God.",
    "Some people are naturally expressive. Others are more reserved. But everyone has something to celebrate when they recognize God’s goodness.",
    "The question isn’t whether we’re going to be moved by something. The question is what’s moving us.",
  ],
  guide_questions: [
    "Think of something good you’ve received lately — a song, a book, a teacher, a habit. Run it through the three questions of the Jesus Test: Is Jesus at the center? Does it lead me toward following him? Does it line up with what he taught? Which question is hardest for you to answer honestly?",
    "Read Luke 9:50. The disciples were focused on who belonged to their group; Jesus was focused on whose name was being honored. Where are you tempted to ask “Is he one of us?” before asking “Is Jesus being honored?”",
    "“When we lose sight of the purpose, we begin protecting the routine.” Is there something in your own life — or in how we worship — where HOW has become more important than WHY? What would it take to bring the purpose back into focus?",
    "Read 2 Samuel 6:1–5, 12–15. David wasn’t celebrating because everything was going his way; he was celebrating because God’s presence was coming home. What has God done lately that you have been slow to celebrate?",
    "How do you express yourself when you’re truly joyful — a goal reached, a big win, a child’s first step? What do you do when you encounter God’s goodness? If you had stood watching David that day, would you have joined him, or questioned him like Michal (2 Samuel 6:20)?",
    "Read Ephesians 5:15–20. “The question isn’t whether we’re going to be moved by something. The question is what’s moving us.” What fills your heart right now? And if our whole community joined us next Sunday, what would they leave believing about our God?",
  ],
  deck_slug: "with-all-his-might",
  points: [
    {
      position: 1,
      title: "Everything Good Must Point to Jesus",
      label: "The Jesus Test",
      body: "The Jesus Test asks three things: Is Jesus truly at the center? Does it lead me toward following Jesus? Does it line up with what Jesus taught? People in Jesus’ day faced the same challenge. In Luke 9:50 the disciples tried to stop someone casting out demons in Jesus’ name — they were focused on who belonged to their group, but Jesus was focused on whose name was being honored. Spiritual growth is learning to make choices that continually move us closer to Jesus.",
    },
    {
      position: 2,
      title: "When We Lose the Purpose, We Protect the Routine",
      label: "Focus",
      body: "The more we stay focused on the important things, the more what we’re doing makes sense. When we lose focus, other things take over — we begin protecting the routine, and before long HOW we do things becomes more important than WHY we do them. Sometimes we become so concerned about how we worship that we lose sight of Who we’re worshiping. That is exactly the tension in 2 Samuel 6.",
    },
    {
      position: 3,
      title: "David Celebrated With All His Might",
      label: "2 Samuel 6",
      body: "The Ark of the Covenant was Israel’s most sacred object — the earthly footstool of God, and proof that God was fighting for them. David and all Israel celebrated with all their might as it came home. Enthusiasm matters, but so does honoring God’s instructions. David wasn’t celebrating because everything was going his way; he was celebrating because God’s presence was coming home. His worship was expressive, but it wasn’t aimless — its center was God. The Psalms invite God’s people into the same joy (Psalm 149:3, 150:4).",
    },
    {
      position: 4,
      title: "Nobody Has to Teach Us to Celebrate",
      label: "Joy",
      body: "A diet goal reached, a big win, a baby’s first step — nobody has to teach us how to celebrate what truly matters. We naturally express what excites us, so why should our joy in God be any different? Some people are naturally expressive and others are more reserved, but everyone has something to celebrate when they recognize God’s goodness. The measure of worship isn’t how much we move, but how deeply our hearts are moved toward God. Would you have joined David — or pulled him aside like Michal?",
    },
    {
      position: 5,
      title: "Be Filled With the Spirit",
      label: "Ephesians 5:18–20",
      body: "When Paul described Spirit-filled worship, he reached for language God’s people already knew — psalms, hymns, and spiritual songs. The problem isn’t celebration; it’s celebration that loses sight of its purpose, like being drunk with wine. Paul doesn’t tell believers to suppress their joy; he tells them what should fill their hearts. The question isn’t whether we’ll be moved by something — it’s what’s moving us. David celebrated with all his might. Paul calls us to worship with Spirit-filled hearts. In both, God remains the focus.",
    },
    {
      position: 6,
      title: "Heaven Celebrates What Is Good",
      label: "Revelation 5 · Luke 15",
      body: "Genuine worship communicates something words alone cannot — an undeniable voice. Heaven celebrates the worthiness of the Lamb (Revelation 5:8–12), and Jesus tells us heaven rejoices when a sinner comes home (Luke 15). If our whole community joined us for worship next Sunday, would they leave convinced that we serve an awesome God and deeply love our Savior? If heaven knows how to celebrate what is good, perhaps we should rediscover the joy of celebrating it here.",
    },
  ],
};
// Lesson 4 — content from Joe's Oct 25 sermon notes (what was preached); the
// reflection questions and quotes are drafts for Joe to review.
const hopeForTheFamily: SermonDetail = {
  ...upcomingLesson(6, "hope-for-the-family", "Hope For The Family", "2026-10-25", 4),
  thesis: "Discovering What Matters. Building What Lasts.",
  teaser:
    "Every family wants to build something that lasts. But with so many challenges, changing expectations, and competing voices, how do we know what really matters?\n\nWhat values should guide our marriages, our parenting, and the decisions we make every day?\n\nMaybe building a stronger family isn’t about having all the answers. Maybe it’s about learning to ask better questions, discovering what matters most, and finding the wisdom to make good decisions.\n\nThis Sunday, October 25, join us as we explore how to build stronger families, seek wisdom, and hold on to what is good.",
  scripture_ref: "1 Corinthians 3:10–17 · 1 Thessalonians 5:21",
  scripture_text: "“For no one can lay any foundation other than the one already laid, which is Jesus Christ.”",
  artwork_url: "/sermons/hope-for-the-family/artwork.jpg",
  summary:
    "Sometimes the greatest thing a family passes down isn’t what they own. It’s how they treat people. Our families give us our first picture of the world, but they don’t have to determine how we see it forever. Paul tells the Corinthians that each of us should build with care, because there is only one foundation: Jesus Christ. Some lives are built on a painful foundation, like Joyce Meyer’s; others walk away from a promising one, like Damon West. Both discovered that their beginning didn’t have to determine their ending. We don’t have to hold on to everything from our past to hold on to what is good — and the foundation matters.",
  nuggets: [
    "Our families give us our first experiences with life, but not all those experiences are good to hold on to.",
    "Healing doesn’t change what happened yesterday. It changes what we carry into tomorrow.",
    "A good foundation doesn’t guarantee good choices, but it gives us something worth returning to.",
  ],
  guide_questions: [
    "Think of a way your family treated people — a habit, a kindness, a way of showing up — that you still carry. What did it teach you about what matters, even though nobody ever said it out loud?",
    "“Our families give us our first picture of the world, but they don’t have to determine how we see it forever.” What is one thing from your family’s picture of the world that you are glad to hold on to? Is there something you have had to question or let go of?",
    "Read 1 Corinthians 3:10–15. Paul says each one should build with care on the one foundation, Jesus Christ. Looking at your home and your daily choices, what are you building with — gold, silver, costly stones, or wood, hay, and straw?",
    "“What gets passed down doesn’t always have to get passed on.” Is there something you received that you want to stop at your generation? Who could walk with you as you build something different?",
    "“Sometimes we walk away from the very things that gave us a strong foundation.” Is there something good you were taught — a habit of prayer, a church family, a value — that you have drifted from? What would it look like to return to it? Who has reminded you of who you can still become?",
    "Read 1 Thessalonians 5:21. “We don’t have to hold on to everything from our past to hold on to what is good.” What will you hold on to, what will you let go of, and who in the next generation is counting on the foundation you are building today?",
  ],
  deck_slug: "hope-for-the-family",
  points: [
    {
      position: 1,
      title: "Family Shapes Who We Become",
      label: "Family Matters",
      body: "Sometimes the greatest thing a family passes down isn’t what they own. It’s how they treat people. We don’t have to have everything to give someone something that matters. Our families give us our first picture of the world, but they don’t have to determine how we see it forever. God designed us for relationships and community. Our families influence our values, beliefs, personalities, and worldview, and family experiences can leave us with wonderful blessings or painful scars.",
    },
    {
      position: 2,
      title: "There’s Hope for Every Generation",
      label: "Start From Something",
      body: "Many of us didn’t have great teachers — no James Dobson, no Paul Faulkner or Carl Brecheen, and we hadn’t read books like His Needs, Her Needs. But we don’t have to start from scratch. What if we could discover what really matters and pass it on to the next generation? What if we could build our families on what lasts? What if we could give the next generation a strong foundation?",
    },
    {
      position: 3,
      title: "Build on the Right Foundation",
      label: "1 Corinthians 3:10–17",
      body: "There was division in the church at Corinth. Paul told them they were infants, not ready for solid food, and addressed the controversy over Paul and Apollos. Verses 10–17 are about building on the right foundation: no one can lay any foundation other than Jesus Christ, and each one should build with care. Gold, silver, costly stones, wood, hay, or straw — the Day will bring it to light. The principle speaks strongly to the very challenges of a family.",
    },
    {
      position: 4,
      title: "What Gets Passed Down Doesn’t Have to Get Passed On",
      label: "A Painful Foundation",
      body: "Not everyone grows up in a loving, supportive family. Some family experiences leave wounds, and sometimes the very people who should have protected us are the ones who hurt us the most. Joyce Meyer’s childhood is a powerful example of how difficult that foundation can be. We may inherit a painful beginning, but we can build a different future. Healing doesn’t change what happened yesterday. It changes what we carry into tomorrow. The past doesn’t have to be the future.",
    },
    {
      position: 5,
      title: "A Good Foundation Gives Us Something Worth Returning To",
      label: "A Promising Foundation Abandoned",
      body: "Not everyone who grows up in a loving, supportive family makes good choices. Damon West had a promising future — a college quarterback, a successful career, and parents who loved and supported him — but his choices took him down a very different path. Sometimes holding on to what is good means letting go of what has hurt us, and sometimes it means returning to what we’ve forgotten. His mom: “You come back as the man we raised.” Hope begins when someone reminds us of who we can still become. His parents couldn’t undo his choices, but they could remind him of his foundation.",
    },
    {
      position: 6,
      title: "There Is Still Hope for the Family",
      label: "1 Thessalonians 5:21",
      body: "Joyce Meyer had to overcome much of what she inherited. Damon West had to rediscover much of what he inherited. Both discovered that their beginning didn’t have to determine their ending. “Hold on to what is good!” We don’t have to hold on to everything from our past to hold on to what is good. You cannot rewrite the beginning of your family’s story, but with God’s help you can influence what happens in the next chapter. Tomorrow’s families are counting on the foundation we are building today. The foundation matters.",
    },
  ],
};

// August–September 2026 series on Isaiah 43:19. Source: Joe's notes and
// YouTube description (sermon-framework / 007_TheNewThingSeries). Lessons 2 and 3
// are not on the site yet; the series strip stays hidden until they are.
const newThingSeries: SeriesRef = {
  slug: "the-new-thing",
  title: "The New Thing",
  scripture_ref: "Isaiah 43:19",
  tagline: "See, I am doing a new thing!",
  artwork_url: "/series/the-new-thing/artwork.jpg",
};

const makeRoomForANewLife: SermonDetail = {
  id: "seed-sermon-9",
  slug: "make-room-for-a-new-life",
  title: "Make Room for a New Life",
  thesis: "The danger isn’t forgetting what God has done. It’s believing His greatest works are all behind us.",
  teaser: null,
  scripture_ref: "Isaiah 43:16–19",
  scripture_text: "“See, I am doing a new thing! Now it springs up; do you not perceive it?”",
  sermon_date: "2026-09-13",
  artwork_url: "/sermons/make-room-for-a-new-life/artwork.jpg",
  summary: "Israel had crossed the Red Sea, and it was the story of their lives. Then Isaiah told them to stop dwelling on the past, because God was about to do something new. Are you still living in yesterday’s victory? And what has to die before something new can live?",
  youtube_url: "https://youtu.be/ykh8tU1NV2M",
  podcast_url: null,
  guide_url: null,
  pdf_url: null,
  nuggets: [
    "Yesterday’s testimony was never meant to become today’s limitation.",
    "We want resurrection without a burial.",
    "Rebirth is the courage to begin again.",
  ],
  guide_questions: [
    "Read Isaiah 43:16–19. God reminds Israel of the Exodus, then says, “Forget the former things; do not dwell on the past.” What do you think He does mean, and what does He not mean? Where is the line between honoring what God has done and getting stuck there?",
    "Which of these sounds most like you right now: “He delivered Israel, but I’m not sure He can deliver me”; “He brought down the walls of Jericho, but I’m still living behind walls of negativity”; “David killed Goliath, but the giants in my house still roam free”? What would it look like to expect something new from God?",
    "“Now it springs up; do you not perceive it?” When someone brings up a new idea — at home, at work, or at church — what is your first reaction: curiosity, or an explanation of why it won’t work? Where might you have dismissed a possibility before you even let yourself see it?",
    "Old doesn’t necessarily mean bad. What is something familiar — a tradition, a routine, a way of serving God — that you hold tightly? Could you hold it with an open hand and still honor it?",
    "Read Romans 6:3–4 and John 12:24. We want resurrection without a burial. What is one thing God may be asking you to release — a habit, an assumption, a way of doing things — to make room for something new?",
    "Read John 3:1–8. Nicodemus had history, Scripture, tradition, knowledge, identity, and position, and Jesus still offered him a new beginning. What might God be trying to bring to life in you, and what will you have to make room for? Read 2 Corinthians 5:17 and Ephesians 4:22–24: what is one step you can take this week?",
  ],
  series: newThingSeries,
  lesson_number: 1,
  is_featured: false,
  deck_slug: "make-room-for-a-new-life",
  speaker: joe,
  points: [
    {
      position: 1,
      title: "God Has Always Been Willing to Do Something New",
      label: "Isaiah 43:16–19",
      body: "God reminds Israel of the Exodus: He made a way through the sea. That was their defining story. And then, almost surprisingly: “Forget the former things; do not dwell on the past. See, I am doing a new thing!” He isn’t saying the Exodus didn’t matter. We can have faith in what God did then and still have no expectation for what God can do now. Same God. Same faithfulness. Different way — through the wilderness this time.",
    },
    {
      position: 2,
      title: "Yesterday’s Testimony Was Never Meant to Become Today’s Limitation",
      label: "Remember, Don’t Remain",
      body: "Remember the Exodus. Remember Jericho. Remember David. He delivered Israel from Egypt, but I’m not sure He can deliver me. He brought down the walls of Jericho, but I’m still living behind walls of negativity. David killed Goliath, but the giants in my house still roam free. Don’t become so attached to what God did yesterday that you fail to recognize what God is doing now.",
    },
    {
      position: 3,
      title: "Do You Not Perceive It?",
      label: "Isaiah 43:19",
      body: "The new thing may already be beginning while we are still looking backward. New possibilities often start small — an idea, a question, a conversation: “What if…?” “Could we…?” Our first response to something unfamiliar is often to criticize it, dismiss it, or explain why it won’t work. You will never begin what you refuse even to imagine.",
    },
    {
      position: 4,
      title: "New Things Disturb Old Things",
      label: "Old Isn’t Bad",
      body: "The difficulty isn’t only believing that God can do something new. New things disturb what we already have: our ways of thinking, our expectations, traditions, and familiar ways of serving God. Old doesn’t necessarily mean bad. Making room for something new doesn’t mean the old thing was wrong; it means God isn’t finished with that stage and it’s time for a new season. Yesterday’s miracle isn’t the blueprint God is obligated to follow tomorrow.",
    },
    {
      position: 5,
      title: "Something Has to Die for Something to Live",
      label: "Romans 6:3–4",
      body: "We love new beginnings, new life, resurrection, rebirth. But Scripture keeps attaching new life to death. Romans 6:3–4 gives the movement: death, burial, resurrection, newness of life. “I have been crucified with Christ” (Galatians 2:20). The seed falls into the earth (John 12:24). We want resurrection without a burial. But the emphasis is on life, not death: what might God be trying to bring to life in me?",
    },
    {
      position: 6,
      title: "You Cannot Enter This New Thing as the Same Old Man",
      label: "John 3:1–8",
      body: "Nicodemus had history, Scripture, tradition, knowledge, identity, and position. Then Jesus said, “You must be born again.” He wasn’t offering an improvement or new information. He was offering a new beginning. Rebirth isn’t the end of the journey; it is the beginning (2 Corinthians 5:17; Ephesians 4:22–24). God isn’t only doing something new around us. He wants to begin something new in us. Rebirth is the courage to begin again.",
    },
  ],
};

// November 2026 series on Romans 8:15. Lesson 1 is full (from Joe’s Nov 1 notes;
// reflection questions + the third quote are drafts for Joe to review);
// Lessons 2–5 are placeholders (title + date) until their material arrives.
const familySeries: SeriesRef = {
  slug: "the-family-of-god",
  title: "The Family of God",
  scripture_ref: "Romans 8:15",
  tagline: "What does it really mean to be part of God’s family?",
  artwork_url: "/series/the-family-of-god/artwork.jpg",
};

const theFatherWhoNeverGaveUp: SermonDetail = {
  ...upcomingLesson(10, "the-father-who-never-gave-up", "The Father Who Never Gave Up", "2026-11-01", 1),
  thesis: "His love never stopped reaching.",
  teaser:
    "We often call God our Father. But have we stopped to think about how remarkable that is?\n\nFrom the garden to the prodigal son’s long road home, the Bible tells the story of a God who wanted more than our worship and obedience. He wanted a family. And when His children wandered, He kept reaching.\n\nThis Sunday we begin The Family of God, a November series on being loved by God, belonging to His family, learning to love one another, and giving thanks for the place He has given us. We start where the story starts: with a Father who never gave up.\n\nHis love never stopped reaching.",
  scripture_ref: "Romans 8:15 · Luke 15:11–32",
  scripture_text: "“The Spirit you received brought about your adoption to sonship. And by him we cry, ‘Abba, Father.’”",
  artwork_url: "/sermons/the-father-who-never-gave-up/artwork.jpg",
  youtube_url: "https://video.fivesixteen.church/2nn8p7rz",
  series: familySeries,
  summary:
    "We praise God “for the Son of Thy love.” Over five Sundays we’re looking at something that runs throughout the entire Bible: God’s desire to have a relationship with us, not simply as our Creator, but as our Father. The Old Testament is a story of the distance God went to show us how much He loves us. But are we hearing what He has been saying since He walked in the garden? God didn’t simply create a world He could rule. He created people He could love. Like the father in Luke 15, He gives us space, keeps the light shining, and welcomes us home, not as hired hands but as sons and daughters who cry, “Abba, Father.” God didn’t send Jesus simply to save us from something. He sent Jesus to bring us back to Someone.",
  nuggets: [
    "God doesn’t simply want our obedience. He wants our hearts.",
    "God didn’t send Jesus simply to save us from something. He sent Jesus to bring us back to Someone.",
    "The greatest gift God offers us isn’t simply a place in heaven. It’s a place in His family.",
  ],
  guide_questions: [
    "How far would you go to convince someone that you love them? Think of an Old Testament story you know well — Noah, Abraham, the Exodus, David. What does it show you about the distance God was willing to go for His people?",
    "A firefighter rescues a child from a burning house. What changes when the child is his own son or daughter? “God doesn’t simply want to rescue us. He wants us home.” Which picture of God have you lived with most: Rescuer, or Father?",
    "Jefferson Fisher asks, “Is what I say what people hear?” Turn that question toward God. What has He been trying to say since He walked in the garden with Adam and Eve? What are you hearing? How do you hear God?",
    "Read John 3:16, Romans 5:8, and Romans 8:15: God’s motivation, His demonstration, and His invitation. Which of the three is hardest for you to believe is meant for you personally? Why?",
    "“A lighthouse doesn’t force anyone to come home. It simply keeps shining so they can find their way back.” Is there someone you love who has wandered — from you, from God, or both? What would keeping the door open for them look like this week?",
    "Read Luke 15:11–24 and Romans 8:15–16. The son came home looking for a place to work; the father welcomed him back as a son. Do you relate to God more like a hired servant or a child? What would change if you truly believed you could cry out, “Abba, Father”?",
  ],
  deck_slug: "the-father-who-never-gave-up",
  points: [
    {
      position: 1,
      title: "Not Simply Our Creator, but Our Father",
      label: "For the Son of Thy Love",
      body: "We praise God “for the Son of Thy love.” Over the next five Sundays we’re looking at something that runs throughout the entire Bible: God’s desire to have a relationship with us. Not simply as our Creator, but as our Father. How far would you go to convince someone that you love them? The Old Testament reveals how far God was willing to go. It is a story of the distance God went to show us how much He loves us and how much we need our Creator. Throughout it God was patient, merciful, and gracious while He worked His plan, and the lesson wasn’t just for the house of Israel. It was for humanity.",
    },
    {
      position: 2,
      title: "He Wants Us Home",
      label: "The First Responder",
      body: "A firefighter rescues a child from a burning home. But what if the child inside that house were his own son or daughter? God doesn’t simply want to rescue us. He wants us home.",
    },
    {
      position: 3,
      title: "Are We Hearing God?",
      label: "Is What I Say What People Hear?",
      body: "Jefferson Fisher, a Texas trial attorney and author of The Next Conversation, asks, “Is what I say what people hear?” What is God trying to communicate to us? What are you hearing? How do you hear God? Do we finally get what God has been trying to communicate since Adam and Eve? What do you see when you see God creating man, or walking in the garden? God’s desire was not merely to have people worship Him. It’s about family.",
    },
    {
      position: 4,
      title: "The New Testament’s Father–Child Story",
      label: "John 3:16 · Romans 5:8 · Romans 8:15",
      body: "Humanity has developed many understandings of God. Judaism recognizes God as Father but does not accept Jesus as His divine Son. Islam rejects the idea that God has a Son. Hinduism and Buddhism understand ultimate reality very differently. But at the heart of Christianity is something extraordinary: God loves us so deeply that He gave His Son, not simply to save us, but to bring us into His family. The temple and the Ark were never God’s ultimate vision of His presence; in the new covenant God lives in us, and the distance barrier has been removed. His motivation: He loved the world (John 3:16). His demonstration: while we were still sinners (Romans 5:8). His invitation: the Spirit of adoption (Romans 8:15). God didn’t simply create a world He could rule. He created people He could love.",
    },
    {
      position: 5,
      title: "Keeping the Door Open",
      label: "God’s Persistence",
      body: "What would it take for us to truly believe that a relationship with God as His son or daughter is better than anything out there? Can we be convinced? Why is that so hard to believe? Many of our deeply held beliefs are rooted in our core, and turning someone around can take a long time. When you can’t be a bridge, be a lighthouse. God wants us to cross the bridge and move closer to Him. A lighthouse doesn’t force anyone to come home. It simply keeps shining so they can find their way back. God wants to close the gap between us and Him. The lighthouse helps us find our way, but the bridge allows us to come home.",
    },
    {
      position: 6,
      title: "The Father Never Gave Up",
      label: "Luke 15 · Romans 8:15–16",
      body: "The son took his inheritance, and the father gave him space. Love doesn’t always prevent someone from walking away. Sometimes we have to remember the goodness of the Father before we’re willing to return to Him. The father didn’t make the inheritance the issue; the relationship mattered more. The son came home looking for a place to work. The father welcomed him back as a son. The Bible is the story of a Father restoring His family: created for fellowship, broken by sin, the way prepared in the Old Testament, and the welcome home through Jesus. We can cry out, “Abba, Father” — a relationship of love, belonging, and intimacy rather than fear. We don’t simply recognize God as our Creator. We come to know Him as our Father.",
    },
  ],
};

// Lesson 2 — built from Joe's final notes (A Place to Belong fnl v2, Nov 6).
const aPlaceToBelong: SermonDetail = {
  ...upcomingLesson(11, "a-place-to-belong", "A Place to Belong", "2026-11-08", 2),
  thesis: "A place at the Father’s table.",
  teaser:
    "Everyone wants to belong somewhere—to be welcomed, accepted, and know that their life matters. But God offers us something greater than simply a place to fit in. Through Jesus Christ, He invites us into His own family.\n\nWhat does it really mean to be a son or daughter of God? And how should that change the way we see ourselves and one another?\n\nJoin us this Sunday as we discover what it means to have a place at the Father’s table.",
  scripture_ref: "Ephesians 2:19 · Luke 15:11–32",
  scripture_text: "“You are no longer foreigners and strangers, but fellow citizens with God’s people and also members of his household.”",
  artwork_url: "/sermons/a-place-to-belong/artwork.jpg",
  series: familySeries,
  deck_slug: "a-place-to-belong",
  summary:
    "Sometimes we can be exactly where we belong and still feel like we don’t belong. Paul says we are no longer foreigners and strangers, but members of God’s household. What makes us family isn’t everything we have in common with one another. It’s the Father we have in common. In Luke 15, the younger son left home believing something better was waiting somewhere else, and the older son stayed home living like a servant. Neither of them knew how to be a son, and the father went out to both of them. The Spirit we received does not make us slaves. It brought about our adoption to sonship. The Father has already come out to meet you. The door is open. There is a place for you.",
  nuggets: [
    "Belonging isn’t about how much we have in common. It’s about the Father we have in common.",
    "The son came home questioning his worth. The father welcomed him without questioning his place.",
    "You can live in the Father’s house and still misunderstand the Father’s heart.",
  ],
  guide_questions: [
    "Read Ephesians 2:19. Many people quietly carry questions like “Am I accepted?” and “Is there really a place for someone like me?” Which of these have you carried? Paul could have stopped at “citizens.” What is the difference between having rights and having a seat at the table?",
    "Read Luke 15:12–13. “He was in the right place, but he was looking at it through the wrong eyes.” When have you looked at a good place in your life — your home, your family, your church — and believed something better was waiting somewhere else?",
    "Read Genesis 3:5. The serpent didn’t say, “God is evil.” He said, “God is holding something back from you.” What voices are influencing your decisions right now? How can you tell which ones are speaking for the Father?",
    "Read Luke 15:18–22. The son rehearsed his speech all the way home, but the father interrupted it with a robe, a ring, and sandals. What speech about yourself have you been rehearsing to God? What do you think the Father would say back?",
    "Read Luke 15:28–31. The older son never left home and still described his life as “slaving.” Where do you see yourself in the older brother? Is there someone whose welcome you have found hard to celebrate?",
    "Read Romans 8:15. “A servant asks, ‘Am I good enough?’ A son asks, ‘What does my Father want?’” Which question do you ask more often? What is one way you could help make room for someone in our church family this week?",
  ],
  points: [
    {
      position: 1,
      title: "The Question We All Ask: Do I Belong Here?",
      label: "Ephesians 2:19",
      body: "Many people quietly carry questions through life: Am I accepted? Am I good enough? Is there really a place for someone like me? Notice how far Paul says we have traveled. We were foreigners. We were strangers. Now we are fellow citizens. And then he goes one step further: members of his household. A citizen has rights. A member of the household has a seat at the table. We don’t all look alike, think alike, or even speak the same language. What makes us family isn’t everything we have in common with one another. It’s the Father we have in common. Are we seeing the Father’s house through the Father’s eyes, or through our own?",
    },
    {
      position: 2,
      title: "When We Lose Sight of Home",
      label: "Luke 15:12–13 · Genesis 3:5",
      body: "In that world, a son received his inheritance when his father died. To ask for it while the father was still living was to say, “I wish you were already gone.” Before this son ever left home, he had already left his father in his heart. He was in the right place, but he was looking at it through the wrong eyes. The serpent did the same thing in the garden. He didn’t say, “God is evil.” He said, “God is holding something back from you.” That is the same voice the younger son heard, and the same voice we hear. Sometimes the greatest danger isn’t simply making a wrong decision. It’s failing to recognize the voices influencing our decisions. When we abandon kingdom values, we become vulnerable to destructive values.",
    },
    {
      position: 3,
      title: "The Father Never Stopped Making Room",
      label: "Luke 15:18–22",
      body: "The son rehearsed his speech all the way home. He had decided what he was: not a son anymore, a hired hand. But you can only see someone “a long way off” if you are looking. The father had been watching that road. The son never finished his speech. The father would not let his son ask to be a slave. The best robe. A ring for his finger. Sandals for his feet. Servants went barefoot. Sons wore sandals. Every item said, “You are not a servant here. You are my son.” Families aren’t perfect, and we bring our own struggles into the family. Our Father knows all of them, and none of them diminish His love for us.",
    },
    {
      position: 4,
      title: "Learning to See Home Through the Father’s Eyes",
      label: "Luke 15:28–31",
      body: "The older son stayed home, but he became resentful. “All these years I’ve been slaving for you.” He did everything right, and he still thought of himself as a slave. The younger son came home planning to ask to be a servant. The older son had been living at home as though he already was one. Neither of them knew how to be a son. The father ran to the one who was far away, and he went out to the one standing just outside the door. If we are honest, most of us are the older brother. Belonging is not earned by years of faithful service any more than it is lost by years of failure. It is not about seniority. It is about the Father.",
    },
    {
      position: 5,
      title: "There’s a Place for You",
      label: "Romans 8:15",
      body: "This is the story of the two sons in a single verse. The Spirit you received does not make you slaves. It brought about your adoption to sonship. A servant asks, “Am I good enough? Have I done enough? Will I be sent away?” A son asks, “What does my Father want?” A servant lives in fear of losing his place. A son knows his place was never up for discussion. And a hired hand would never call the master “Abba.” Our belonging is rooted in our relationship with the Father. The church is not simply a place we attend, but a family where we belong, and where we learn to make room for one another.",
    },
    {
      position: 6,
      title: "The Door Is Open",
      label: "Luke 15:32",
      body: "The younger son needed to come home. The older son needed to recognize what he already had. And both needed to understand the heart of their father. Jesus never tells us whether the older brother went in to the celebration. The story ends with the father’s invitation still open. The next line of the story belongs to the one listening. Sometimes finding our place isn’t about finding somewhere new. It’s about learning to see the Father’s house through the Father’s eyes. The Father has already come out to meet you. The door is open. There is a place for you.",
    },
  ],
};

// Lesson 3 — built from Joe's sermon notes (Sermon-Notes-Print, Nov 15) + his 23 slides.
const learningToLoveLikeFamily: SermonDetail = {
  ...upcomingLesson(12, "learning-to-love-like-family", "Learning to Love Like Family", "2026-11-15", 3),
  thesis: "Living together as His children.",
  teaser:
    "It’s one thing to be part of a family. It’s another thing to learn how to live like one. We misunderstand one another, disagree over things that don’t really matter, and say things we wish we could take back. Even in the church, loving one another isn’t always easy.\n\nBut God doesn’t bring us into His family because we’ve already mastered loving others. He brings us together so we can learn to love as He loves: patience when others disappoint us, forgiveness when we’ve been hurt, words that build others up, and grace even when it isn’t easy.\n\nJoin us this Sunday as we discover how our relationships with one another shape us into the people our Father wants us to become. God’s family isn’t made up of perfect people. It’s made up of people learning to love one another with the love of a perfect Father.",
  scripture_ref: "1 John 4:7–12",
  scripture_text: "“Dear friends, since God so loved us, we also ought to love one another.”",
  artwork_url: "/sermons/learning-to-love-like-family/title-slide.jpg",
  series: familySeries,
  deck_slug: "learning-to-love-like-family",
  summary:
    "Last Sunday we asked whether we belong. This week we discovered that belonging carries a responsibility. We don’t choose our family, but we choose how we love them. John says, “Dear friends, let us love one another, for love comes from God.” Children resemble their parents, and people notice the resemblance. The greatest family resemblance we can have is to love people the way our Father loves us. Programs don’t make us a family; relationships do. It’s easy to love the idea of family and harder to love actual people, especially when we’re the difficult one. But when we’re secure in God’s love, we don’t have to win the argument or get our way. We can make room for others. Love is not a learned technique, but by building good life techniques, we extend our ability to love. Adoption makes us family. Love teaches us how to live like family.",
  nuggets: [
    "We don’t become family because we’re all alike. We become family because we belong to the same Father.",
    "The greatest family resemblance we can have is to love people the way our Father loves us.",
    "Adoption makes us family. Love teaches us how to live like family.",
  ],
  guide_questions: [
    "“We don’t choose our family, but we choose how we love them.” Think of your own family and your church family. Who is easy for you to love? Who takes more effort? Read Romans 12:4–5. What does it mean that each member “belongs to all the others”?",
    "Read 1 John 4:1–6 and Matthew 16:13–17. Jesus asked, “Who do you say I am?” What voices shape the way you see God, yourself, and other people? How can you tell which ones are speaking truth?",
    "Read Ephesians 5:1–2 and John 13:34–35. Children often resemble their parents. If someone watched how you treat people this week, what would they learn about your Father?",
    "“A church can have a full calendar and still have people with empty hearts.” Of the four tips (listen to understand, speak to build up, learn how to help, be a lighthouse and build bridges), which one comes hardest for you? Name one person you could practice it with this week.",
    "“Sometimes we’re the difficult person.” What baggage do you bring into the family? How does being secure in God’s love free you from needing to win the argument or get your way?",
    "Read 1 John 4:11–12. No one has ever seen God, but people can see His love in us. “Adoption makes us family. Love teaches us how to live like family.” What is one way you can let the love you believe in shape the way you live this week?",
  ],
  points: [
    {
      position: 1,
      title: "Whose Voice Is Shaping Your Life?",
      label: "1 John 4:1–6 · Matthew 16:13–17",
      body: "We don’t choose our family, but we choose how we love them. God brings together people with different backgrounds, personalities, opinions, experiences, and even different ideas about how things ought to be done. We don’t become family because we’re all alike. We become family because we belong to the same Father. Before John says “let us love one another,” he begins by exposing a problem: voices. Two competing voices, truth and falsehood, and influence can persuade us to dislike something we once held dear. Jesus asked His disciples, “Who do you say I am?” and Peter’s answer came from the Father in heaven. We may come from different backgrounds, but we belong to the same Father, confess the same Savior, and are called to listen to the same Spirit.",
    },
    {
      position: 2,
      title: "Something Isn’t Lining Up",
      label: "Ephesians 5:1–2 · John 13:34–35",
      body: "We often say that children resemble their parents. Sometimes it’s physical appearance. Sometimes it’s the way they speak, laugh, walk, or respond to situations. And people notice the resemblance. Paul tells us to follow God’s example as dearly loved children and walk in the way of love, just as Christ loved us. Jesus says people will recognize His disciples by their love for one another. When our love and our lives don’t line up, there isn’t a family resemblance. The greatest family resemblance we can have is to love people the way our Father loves us. If God is love, what should people recognize in His children?",
    },
    {
      position: 3,
      title: "Relationships Matter",
      label: "Four Quick Tips for Relationships",
      body: "Churches can become so focused on activities, programs, schedules, and traditions that they lose sight of the people those things are supposed to serve. Programs aren’t bad, but programs don’t make us a family. Relationships do. A church can have a full calendar and still have people with empty hearts. Patience, forgiveness, kindness, and grace become real as we learn to live together as imperfect brothers and sisters. Four quick tips: listen to understand, not to prepare your response. Speak to build up, not to wound. Learn how to help instead of assuming there’s nothing you can do. And be a lighthouse and build bridges. Love isn’t just something we need more of. It’s something we need to become better at expressing.",
    },
    {
      position: 4,
      title: "It Isn’t About Trying Harder",
      label: "1 John 4:9–11",
      body: "It’s easy to love the idea of family. It’s harder to love actual people. People come with baggage: opinions, habits, insecurities, wounds, and expectations. And we bring our own baggage into the family, too. Sometimes we’re the difficult person. It’s easy to love people when they fit into our world; the real challenge begins when love asks us to step into theirs. My value begins with the reality that I am loved by God. When I’m secure in His love, I don’t have to win an argument to establish my worth or insist on getting my way. I can make room for other people. A loving heart gives us the desire to care. A teachable heart helps us learn how.",
    },
    {
      position: 5,
      title: "What Do People Experience When They Encounter Us?",
      label: "1 John 4:11–12",
      body: "No one has ever seen God, but if we love one another, God lives in us and His love is made complete in us. Our struggle is often to show that we care. Love is not a learned technique, but by building good life techniques, we extend our ability to love. The love in our hearts may be genuine, but the skills we develop help that love reach other people. God’s love conquers our human spirit, the way we do things, so His Spirit is no longer caged in us and is free to work through us. Listening to the heart of God shows in caring for the hearts of His people. Adoption makes us family. Love teaches us how to live like family.",
    },
    {
      position: 6,
      title: "Let Love Shape the Way We Live",
      label: "Closing",
      body: "When our relationships don’t reflect the love of our Father, something in our spiritual lives needs attention. We belong to the same Father, share the same faith, and have received the same extraordinary love. So why do misunderstandings become arguments, and differences become divisions? Perhaps part of the answer is that we haven’t fully learned to let the love we believe in shape the way we live. We cannot claim to be listening to the heart of our Father while continually ignoring the hearts of His people. The more we learn to listen to our Father, the better we can learn to love His family. Whose voice has captured your heart?",
    },
  ],
};

// Lesson 4 — built from Joe’s notes (The Family of God series - lsn 4) + his 15 slides.
// Points are kept short on purpose: Joe doesn’t want the whole sermon online, and the
// deck, points, and handouts stay hidden until Sunday begins (isReleased in lib/series.ts).
const thankfulToBeHis: SermonDetail = {
  ...upcomingLesson(13, "thankful-to-be-his", "Thankful to Be His", "2026-11-22", 4),
  thesis: "Our gratitude for His blessings.",
  hook: "Can you still be thankful when some blessings are missing?",
  teaser: "Perhaps the greatest reason for thanksgiving isn’t found in what we have, but in who we belong to.",
  scripture_ref: "1 John 3:1",
  scripture_text: "“See what great love the Father has lavished on us, that we should be called children of God!”",
  artwork_url: "/sermons/thankful-to-be-his/artwork.jpg",
  series: familySeries,
  deck_slug: "thankful-to-be-his",
  nuggets: [
    "God hasn’t simply given us something to be thankful for. He’s given us someone to belong to.",
    "Gratitude doesn’t always change what is happening around us. But it changes what is happening within us.",
    "Perhaps the secret to a thankful heart isn’t trying harder to be grateful. Perhaps it’s seeing more clearly how deeply we are loved.",
  ],
  guide_questions: [
    "Think of someone whose presence makes a day better just by walking in the door. What is it about them? Read 1 John 3:1. What does John want us to see?",
    "Read Romans 8:15. “There’s a difference between having something and being someone.” When you list what you’re thankful for, how much of it is something you have, and how much is someone you are?",
    "Think about a season when your list of blessings got shorter. What did you hold on to? What would it mean for your gratitude to be rooted in who you belong to, not in your circumstances?",
    "“You’re always welcome at our house” is hospitality. “This is your home” is identity. When has someone made you feel like family? How could you do that for someone this week?",
    "Read 1 John 3:16. Think of a gift that meant more once you learned what it cost the giver. How does the cross change the way you see the Father’s love?",
    "Read Luke 15:11–32. Both sons lived in the same house; only one came to see what home was worth. Where do you need contentment, joy, or peace without everything being perfect? Take a moment this week just to look at how deeply you are loved.",
  ],
  points: [
    {
      position: 1,
      title: "Having Something or Being Someone",
      label: "Romans 8:15",
      body: "Adoption changes more than an address. Somewhere along the way, having a new family becomes being a member of one.",
    },
    {
      position: 2,
      title: "See What Kind of Love",
      label: "1 John 3:1",
      body: "Lavished: generosity, abundance, extravagance. John is almost amazed by what he’s describing. “And that is what we are!”",
    },
    {
      position: 3,
      title: "The Gift Becomes Greater When We Understand the Giver",
      label: "1 John 3:16",
      body: "There’s a difference between the price of a gift and the love behind it.",
    },
    {
      position: 4,
      title: "Gratitude Changes the Way We Experience Ordinary Life",
      label: "Luke 15",
      body: "Gratitude doesn’t always change what is happening around us. But it changes what is happening within us.",
    },
    {
      position: 5,
      title: "The Extraordinary Privilege of Calling God Father",
      label: "Belonging",
      body: "The One who created the universe invites us into a relationship so personal that we can call Him Father.",
    },
    {
      position: 6,
      title: "An Invitation to Look",
      label: "Closing",
      body: "1 John 3:1 doesn’t begin with a command to be grateful. It begins with an invitation to look.",
    },
  ],
};

// Lesson 5 — built from Joe’s notes (The Family of God series - lsn 5 - notes) + his 14 slides.
// Points kept short (held until Sunday, isReleased). Quotes = his “golden nugget” lines, word for word.
const theFamilyBusiness: SermonDetail = {
  ...upcomingLesson(14, "the-family-business", "The Family Business", "2026-11-29", 5),
  thesis: "Our participation in His purpose.",
  hook: "What if being part of a family means more than sharing a name?",
  teaser: "Being part of God’s family isn’t just about what we receive from our Father, but what we can accomplish together with Him.",
  scripture_ref: "Luke 2:49 (NKJV)",
  scripture_text: "“Did you not know that I must be about My Father’s business?”",
  artwork_url: "/sermons/the-family-business/title-slide.jpg",
  youtube_url: "https://video.fivesixteen.church/hnp7h4ar",
  series: familySeries,
  deck_slug: "the-family-business",
  nuggets: [
    "God doesn’t expect the same from everyone, but He expects something from everyone.",
    "We don’t just belong to the family. We belong to everything the family is and stands for.",
    "The Father’s business has always been about bringing His children home.",
  ],
  guide_questions: [
    "“Good business is not just about what you have. It’s about what you do with what you have.” Think of a business that served you well, and one that didn’t. What made the difference?",
    "Read Luke 15:11–13. “You can live in the Father’s house without learning the Father’s ways.” What are some of the Father’s ways you’ve picked up over the years? Which ones are you still learning?",
    "Read Romans 12:11 and 1 Peter 4:10. What has God placed in your hands — time, skills, resources, relationships? How are you using them to serve others?",
    "Read Matthew 25:14–30. The servants had different abilities and different responsibilities, but the same expectation of faithfulness. What might “doing something with what you’ve been given” look like for you this week?",
    "Read Luke 2:49 and Romans 8:15. We aren’t just invited into God’s house; we’re invited to take part in His work. What does it mean to you that the Father’s business becomes our business?",
    "Read Luke 19:10. Jesus noticed people others overlooked and reached people others had given up on. Who might be waiting for someone to notice them? What is one way you could help bring someone home?",
  ],
  points: [
    {
      position: 1,
      title: "Good Business, Bad Business",
      label: "The Family Business",
      body: "Good business is not just about what you have. It’s about what you do with what you have.",
    },
    {
      position: 2,
      title: "Living in the Father’s House",
      label: "Luke 15",
      body: "You can live in the Father’s house without learning the Father’s ways.",
    },
    {
      position: 3,
      title: "There Are Expectations in the Kingdom",
      label: "Romans 12:11 · 1 Peter 4:10",
      body: "Being blessed with resources and being responsible with resources are two different things.",
    },
    {
      position: 4,
      title: "Different Gifts, the Same Faithfulness",
      label: "Matthew 25:14–30",
      body: "Different abilities. Different responsibilities. The same expectation of faithfulness.",
    },
    {
      position: 5,
      title: "About My Father’s Business",
      label: "Luke 2:49 · Romans 8:15",
      body: "We aren’t just invited into God’s house. We’re invited to participate in His work.",
    },
    {
      position: 6,
      title: "The Business Remains the Same",
      label: "Luke 19:10",
      body: "Times may change, and the way we do things may change, but the business remains the same.",
    },
  ],
};

// December 2026 series. Lesson 1 announced from Joe's Dec 6 bulletin article + his title slide.
// No key verse yet (Joe hasn’t named one). Three lessons: Dec 6, 20, 27.
const giftsSeries: SeriesRef = {
  slug: "gifts-worth-giving",
  title: "Gifts Worth Giving",
  scripture_ref: null,
  tagline: "Some of the most meaningful gifts cannot be wrapped.",
  artwork_url: "/series/gifts-worth-giving/artwork.jpg",
};

const theGiftOfPerspective: SermonDetail = {
  ...upcomingLesson(15, "the-gift-of-perspective", "The Gift of Perspective", "2026-12-06", 1),
  thesis: "Helping others see what they have yet to discover.",
  hook: "What might we discover if we learned to see things a little more like Jesus does?",
  teaser: "Sometimes the greatest change in our lives begins not with a change in our circumstances, but with a change in how we see them.",
  artwork_url: "/sermons/the-gift-of-perspective/title-slide.jpg",
  youtube_url: "https://video.fivesixteen.church/s68hn2ch",
  series: giftsSeries,
  // Deck + handouts from Joe's "Gifts Worth Giving - lsn 01 fnl" notes + his 16 slides (2026-12-04).
  // Held until Sunday (isReleased). Quotes = his three "Gold Nugget" lines, word for word.
  // Guide questions are drafts for Joe to check.
  deck_slug: "the-gift-of-perspective",
  nuggets: [
    "We can become so committed to what we believe about God that we stop allowing God to teach us.",
    "The building is where the believers gather. The people are where God dwells.",
    "We must never compromise God’s truth, but we must always be willing to reconsider our understanding of it.",
  ],
  guide_questions: [
    "Think of something you were sure about before you saw it from the inside — school, parenting, a job. What changed your mind?",
    "Read Mark 3:1–6. The religious leaders were so committed to their understanding of the Sabbath that they missed the goodness of healing a man. Where could a firmly held view keep us from seeing what God is doing?",
    "Read John 4:19–24 and 1 Corinthians 3:16–17. If the people are where God dwells, how does that change the way you think about “going to church”?",
    "Read 1 Peter 4:10. Tools are not the mission; they help us accomplish the mission. What tools has God put in our hands — talents, money, technology, our building? Are we ever more attached to a tool than to the purpose it serves?",
    "Read 1 Corinthians 10:23–24, 31–33. Does it violate a biblical teaching? Is it beneficial? Does it help us accomplish our mission? Which of these questions is hardest for you to ask honestly, and why?",
    "Read Proverbs 18:13, 17 and James 1:19. Before you criticize a decision someone has made, how could you give them the chance to help you understand it? Who might need that from you this week?",
  ],
  points: [
    {
      position: 1,
      title: "We Don’t Always Know What We Think We Know",
      label: "Opening",
      body: "Not knowing what you don’t know. Becoming loyal to previous conclusions. Judging something without understanding it from the inside.",
    },
    {
      position: 2,
      title: "God Has Always Been Helping Us See More Clearly",
      label: "John 1:18 · Mark 3:1–6",
      body: "Jesus was not abandoning God’s truth. He was correcting people’s understanding of it.",
    },
    {
      position: 3,
      title: "From the Temple to the People",
      label: "1 Corinthians 3:16–17 · Ephesians 2:19–22",
      body: "The building is where the believers gather. The people are where God dwells.",
    },
    {
      position: 4,
      title: "Buildings Are Tools for the Kingdom",
      label: "1 Peter 4:10",
      body: "Tools are not the mission; they help us accomplish the mission.",
    },
    {
      position: 5,
      title: "There Are Biblical Boundaries",
      label: "1 Corinthians 10:23–24, 31–33",
      body: "Flexibility does not mean abandoning biblical standards.",
    },
    {
      position: 6,
      title: "Give One Another This Gift",
      label: "Proverbs 18:17 · James 1:19",
      body: "Understanding someone’s perspective does not obligate you to agree with them, but it may change how you respond to them.",
    },
  ],
};

// Lessons 2–3 announced from Joe's Dec 20 + Dec 27 bulletin articles (word for word) + his title slides.
// No sermon Dec 13 (Joe isn't preaching), so the series skips that Sunday.
const theGiftOfHope: SermonDetail = {
  ...upcomingLesson(16, "the-gift-of-hope", "The Gift of Hope", "2026-12-20", 2),
  thesis: "Helping others see what could be.",
  hook: "What we see today is not all there is to see.",
  teaser: "Because of Jesus, tomorrow holds possibilities that yesterday could never take away.",
  artwork_url: "/sermons/the-gift-of-hope/title-slide.jpg",
  youtube_url: "https://video.fivesixteen.church/msskc3pw",
  series: giftsSeries,
  // Deck + handouts from Joe's "Gifts Worth Giving - lsn 2 - WHITE notes" + his 13 slides (2026-12-20).
  // Quotes = his two "Gold nugget" lines + slide 8, word for word. Guide questions are drafts for Joe.
  scripture_ref: "Romans 15:13",
  scripture_text:
    "“May the God of hope fill you with all joy and peace as you trust in him, so that you may overflow with hope by the power of the Holy Spirit.”",
  deck_slug: "the-gift-of-hope",
  nuggets: [
    "Don’t wait until a blessing becomes a memory to recognize its value.",
    "Darkness is not evidence that God is absent.",
    "Hope is not the expectation that tomorrow will be easy. It is the assurance that we will not face tomorrow alone.",
  ],
  guide_questions: [
    "Read Isaiah 9:2. Think of a dark season you’ve walked through. Looking back, what was God doing that you couldn’t see at the time?",
    "Read Luke 2:8–14 and Matthew 2:1–2, 9–11. The shepherds and the Magi were very different people, but both responded to what God revealed. What helps you notice what God is doing, and what keeps you from noticing?",
    "What might God be providing today that we won’t fully appreciate until twenty years from now?",
    "Read Matthew 1:23 and 1 Timothy 1:1. What is the difference between hoping things will get better and hoping in a person? Why does that matter when health, loneliness, money, or loss press in?",
    "Read Romans 15:13. Where does hope come from, how does it get in, and by what power? Where have you been trying to talk yourself into hope on your own?",
    "Recognize, remind, walk alongside: which comes hardest for you? Who is one person you could sit beside this week?",
  ],
  points: [
    {
      position: 1,
      title: "God Works in the Dark",
      label: "Isaiah 9:2",
      body: "God can be doing something wonderful while we are still surrounded by darkness.",
    },
    {
      position: 2,
      title: "The Christmas Story Belongs to the Noticers",
      label: "Luke 2:8–14 · Matthew 2:1–2, 9–11",
      body: "Don’t wait until a blessing becomes a memory to recognize its value.",
    },
    {
      position: 3,
      title: "Hope Has a Name",
      label: "Matthew 1:23 · 1 Timothy 1:1",
      body: "Our hope rests in a person, not in a prediction about our circumstances.",
    },
    {
      position: 4,
      title: "Receive Hope, Then Give It",
      label: "Romans 15:13",
      body: "You can’t give away a hope you haven’t received. The overflow is what lands on the people around us.",
    },
    {
      position: 5,
      title: "Recognize, Remind, Walk Alongside",
      label: "Give the gift of hope",
      body: "Never underestimate what one person sitting beside you can do.",
    },
    {
      position: 6,
      title: "Look for the Star",
      label: "Closing",
      body: "Our dark nights have a Star.",
    },
  ],
};

const theGiftOfRemembrance: SermonDetail = {
  ...upcomingLesson(17, "the-gift-of-remembrance", "The Gift of Remembrance", "2026-12-27", 3),
  thesis: "Yesterday’s faithfulness, tomorrow’s courage.",
  hook: "What could the coming year look like if we applied the wisdom we gained this year?",
  teaser: "We cannot rewrite yesterday, but with God’s help, we can allow yesterday to make us wiser, stronger, and better prepared for tomorrow.",
  artwork_url: "/sermons/the-gift-of-remembrance/title-slide.jpg",
  deck_slug: "the-gift-of-remembrance",
  series: giftsSeries,
  // Points + handouts from Joe's "Gift of Remembrance - sermon notes FINAL" (2026-12-26).
  // Key verse = the one on his printed handout. Quotes = his bold lines, word for word. Guide
  // questions are drafts built around the handout's "My stones of remembrance" questions.
  scripture_ref: "Lamentations 3:21–23",
  scripture_text:
    "“Yet this I call to mind and therefore I have hope: Because of the Lord’s great love we are not consumed, for his compassions never fail. They are new every morning; great is your faithfulness.”",
  nuggets: [
    "Remembering God’s faithfulness yesterday gives us courage to trust Him tomorrow.",
    "Don’t walk away from a hard year with only its wounds. Walk away with its wisdom.",
    "Putting something behind us doesn’t mean it never mattered. It means something else matters more.",
  ],
  guide_questions: [
    "Read Joshua 4:6–7 and 1 Samuel 7:12. Where did you see God in 2026? Name specific things, not just “everything.” Which one deserves a stone: a photo, a note, or a journal page you’ll see again?",
    "Read Deuteronomy 8:2, 11–18. Why is it easier to forget God when life is going well? What blessings from this year might you have overlooked?",
    "Read 1 Samuel 17:34–37. David remembered the lion and the bear before he faced Goliath. What has God already brought you through that could give you courage for what’s ahead?",
    "Read Hebrews 12:1 and Philippians 3:12–14. What weight do you need to leave behind? What lesson from it do you want to carry into 2027?",
    "Read Lamentations 3:19–23. Jeremiah doesn’t deny the suffering; he chooses what to bring to mind. What do you call to mind most often, and what is it training you to look for?",
    "Read Psalm 145:4. Who will you help remember? What story of God’s faithfulness could you tell them this week?",
  ],
  points: [
    {
      position: 1,
      title: "God Builds Reminders",
      label: "Joshua 4:6–7 · Luke 22:19",
      body: "God knows how quickly we forget. So He gave His people ways to remember.",
    },
    {
      position: 2,
      title: "Remember What God Has Done",
      label: "Deuteronomy 8:2, 11–18 · 1 Samuel 17:37",
      body: "Remembering God’s faithfulness yesterday gives us courage to trust Him tomorrow.",
    },
    {
      position: 3,
      title: "Remember the Lesson, Leave the Weight",
      label: "Hebrews 12:1 · 1 Corinthians 10:1–13",
      body: "We do not have to carry the pain of every experience into the future, but we should carry its wisdom.",
    },
    {
      position: 4,
      title: "Put It Behind You Without Denying It",
      label: "Philippians 3:12–14",
      body: "Putting something behind us doesn’t mean it never mattered. It means something else matters more.",
    },
    {
      position: 5,
      title: "Give the Gift of Remembrance",
      label: "Joshua 4:21–24 · Psalm 145:4",
      body: "Sometimes the greatest gift for a discouraged person is to remind them of what they already know but have forgotten.",
    },
    {
      position: 6,
      title: "Choose What You Carry Into 2027",
      label: "Lamentations 3:21–23 · Romans 12:2",
      body: "What we call to mind trains our eyes for what comes next.",
    },
  ],
};

// Announced from Joe's Jan 3 bulletin article (word for word) + his title slide. He hasn't named the
// January series yet, so it stands alone. Points + handouts wait for his final outline.
const eyesForward: SermonDetail = {
  ...upcomingLesson(18, "eyes-forward", "Eyes Forward", "2027-01-03", 1),
  thesis: "Letting go of the weight. Taking hold of what’s ahead.",
  hook: "What could God do in us this year if our hands were free?",
  teaser: "Maybe the hardest part isn’t the weight. It’s our grip.",
  scripture_ref: "Hebrews 12:1–2 (NKJV)",
  scripture_text:
    "“…let us lay aside every weight, and the sin which so easily ensnares us, and let us run with endurance the race that is set before us, looking unto Jesus…”",
  artwork_url: "/sermons/eyes-forward/title-slide.jpg",
  series: null,
  lesson_number: null,
};

export const seedSermons: SermonDetail[] = [
  eyesForward,
  theGiftOfRemembrance,
  theGiftOfHope,
  theGiftOfPerspective,
  theFamilyBusiness,
  thankfulToBeHis,
  learningToLoveLikeFamily,
  aPlaceToBelong,
  theFatherWhoNeverGaveUp,
  hopeForTheFamily,
  withAllHisMight,
  askBetterQuestions,
  theJesusTest,
  hardTruth,
  bagOfSeeds,
  makeRoomForANewLife,
];

/**
 * Slide decks — Joe's real image slides, served from
 * public/sermons/[slug]/slides/NN.jpg. Each deck's HTML is a single
 * full-bleed <img> per slide (styled by app/slides/slides.css).
 */

function imageSlide(dir: string, n: number, alt: string): string {
  const file = String(n).padStart(2, "0");
  return `<img class="slide-image" src="/sermons/${dir}/slides/${file}.jpg" alt="${alt}">`;
}

/** A clip slide — plays from Joe's FiveSixteen video host, loaded only on play.
 *  The deck viewer lists every clip slide by its title under the slides. */
function videoSlide(src: string, poster: string, title: string): string {
  return `<video class="slide-video" src="${src}" poster="${poster}" title="${title}" controls playsinline preload="none"></video>`;
}

/** Authoring shape — outline_html and bg default to null in buildDeck. */
type SeedSlideInput = {
  position: number;
  html: string;
  notes: string | null;
  outline_html?: string;
  bg?: string;
};

const hardTruthSlides: SeedSlideInput[] = [
  {
    position: 1,
    html: imageSlide("the-hard-truth-about-the-kingdom", 1, "The Hard Truth About the Kingdom — Matthew 25:14–30"),
    notes: "Welcome everyone. Read Matthew 25:14–30 in full. It sounds like a story about money — it isn't.",
  },
  {
    position: 2,
    html: imageSlide("the-hard-truth-about-the-kingdom", 2, "Introduction — The Kingdom Comes First. Seek first the Kingdom of God, Matthew 6:33"),
    notes: "If you don't get the Kingdom right, you don't get Jesus right. The Kingdom was Jesus' central message — Matthew 6:33.",
  },
  {
    position: 3,
    html: imageSlide("the-hard-truth-about-the-kingdom", 3, "The Five-Talented Servant — Prepared. Faithful. Fruitful. God celebrates trust."),
    notes: "He knew the expectation. He learned, built a process, made it a habit — and when it came time to act, he did. God celebrates trust.",
  },
  {
    position: 4,
    html: imageSlide("the-hard-truth-about-the-kingdom", 4, "Faithfulness, Not Comparison — be faithful with what you have"),
    notes: "He could have complained — 'Why did he get five and I only got two?' Instead he put his talents to work. Faithfulness, not comparison.",
  },
  {
    position: 5,
    html: imageSlide("the-hard-truth-about-the-kingdom", 5, "Fear Buries Potential — don't bury what God has entrusted to you"),
    notes: "He was afraid. He protected the talent and completely failed to use it. Fear stops the flow of faith — slow down here.",
  },
  {
    position: 6,
    html: imageSlide("the-hard-truth-about-the-kingdom", 6, "Five Hard Truths About the Kingdom — wake up, step up, get to work"),
    notes: "Everyone has talent. You're on the clock. Talent is meant to be used, not admired. Accountability is real. Talents increase only when you use them.",
  },
  {
    position: 7,
    html: imageSlide("the-hard-truth-about-the-kingdom", 7, "Faithful Today. Impact Tomorrow. The Kingdom Forever. — Well done, good and faithful servant, Matthew 25:21"),
    notes: "Final challenges: What talent have you buried? What step of faith have you been afraid to take? Land Matthew 25:21 — 'Well done.'",
  },
];

const bagOfSeedsSlides: SeedSlideInput[] = [
  {
    position: 1,
    html: imageSlide("the-bag-of-seeds", 1, "The Bag of Seeds — Full Bags vs Empty Bags, Matthew 13:1–23"),
    notes: "Welcome. Read Matthew 13:1–23. This time, you're not the soil — you're the sower.",
  },
  {
    position: 2,
    html: imageSlide("the-bag-of-seeds", 2, "Point one — Every believer carries a bag. Your bag is not random; it's on purpose."),
    notes: "The farmer scatters everywhere — he never sends soil samples to the lab. God doesn't consult your past to determine your future.",
  },
  {
    position: 3,
    html: imageSlide("the-bag-of-seeds", 3, "Point two — The bag was never meant to stay full. Empty the bag, multiply the seed."),
    notes: "Seed has one purpose: to leave the bag. Rich fool vs Barnabas — one built a bigger barn, the other kept emptying his hands.",
  },
  {
    position: 4,
    html: imageSlide("the-bag-of-seeds", 4, "Point three — Every generation has a bag. Don't let fear or 'not yet' keep your bag full."),
    notes: "Young: 'I don't know enough.' Busy: 'I'm too busy.' Seasoned: 'My time has passed.' Every Kingdom conversation begins with one courageous yes.",
  },
  {
    position: 5,
    html: imageSlide("the-bag-of-seeds", 5, "Point four — Emptying is our job. Growing is God's. We plant, we water, God gives the increase."),
    notes: "The sower never makes a single seed grow. Jonah vs Ananias. Our job is to scatter the seed — we have the easy job.",
  },
  {
    position: 6,
    html: imageSlide("the-bag-of-seeds", 6, "Point five — Some seeds won't grow until after you're gone. Sow today, change tomorrow."),
    notes: "That's not failure — that's seed growing when it's ready. Joseph's bones. The most powerful seeds yield their harvest in your absence.",
  },
  {
    position: 7,
    html: imageSlide("the-bag-of-seeds", 7, "Closing — God never asked us to become the harvest. He simply asked us to empty the bag."),
    notes: "Empty the bag. Trust God with the harvest. Jesus sowed every seed He had — He poured it all out on the cross. Invitation.",
  },
];

/**
 * Open Water Faith — converted from Joe's hand-built presentation module.
 * Video-loop backgrounds: "shore" (beached boat) until "Cut the Rope",
 * then "open" (open water) to the end. Split quotes are single slides
 * with staged reveals — one click, the second line lands on its own.
 * Empty html = background only (story beats live in the outline).
 */
const openWaterFaithSlides: SeedSlideInput[] = [
  {
    position: 1,
    bg: "shore",
    html: `<p class="kicker">The Cisco Church</p><div class="rule-line"></div><h1>Open Water Faith</h1><p class="sub">Don't miss the adventure because you never left the shore.</p>`,
    outline_html: `<p><strong>Open Water Faith</strong> — title up. Hold through the welcome.</p>`,
    notes: "Hold through the welcome.",
  },
  {
    position: 2,
    bg: "shore",
    html: "",
    outline_html: `<p><strong>Noah and the ark.</strong> We can do a lot of things with boats. In Genesis, God had Noah build an ark — built on dry ground, but it wasn't designed for dry ground. Its purpose could only be realized when the water came.</p>`,
    notes: "Background only.",
  },
  {
    position: 3,
    bg: "shore",
    html: `<h2 class="stage" data-stage="1">It's easy to be satisfied with what a boat can do&hellip;</h2><h2 class="stage" data-stage="2">&hellip;without ever experiencing what it was designed to do.</h2>`,
    outline_html: `<p>It's easy to be satisfied with what a boat can do&hellip; &hellip;without ever experiencing what it was designed to do.</p>`,
    notes: "One click — the second line lands by itself after a beat.",
  },
  {
    position: 4,
    bg: "shore",
    html: `<blockquote>What if we spend our lives trying to keep the boat where it feels safest instead of discovering what it was built for?</blockquote>`,
    outline_html: `<p>What if we spend our lives trying to keep the boat where it feels safest instead of discovering what it was built for?</p>`,
    notes: "Ask the room. Let it sit.",
  },
  {
    position: 5,
    bg: "shore",
    html: "",
    outline_html: `<p><strong>Story — the glass-bottom boat.</strong> Grade school field trip: Aquarena Springs, San Marcos. We could see straight through — the fish, the ground of the river. As the boat moved into deeper water the bottom drifted further away, but you began to see different fish, different things swimming around.</p>`,
    notes: "Background only.",
  },
  {
    position: 6,
    bg: "shore",
    html: `<h2 class="sm">And I wonder sometimes if we settle for seeing only what can be seen from shallow water.</h2>`,
    outline_html: `<p>And I wonder sometimes if we settle for seeing only what can be seen from shallow water.</p>`,
    notes: null,
  },
  {
    position: 7,
    bg: "shore",
    html: "",
    outline_html: `<p><strong>Story — our family boat.</strong> There is a lot you can do with a boat. My wife loves to fish — we used to go out on the lake.</p>`,
    notes: "Background only.",
  },
  {
    position: 8,
    bg: "shore",
    html: `<h2>Luke 5:4</h2><p class="sub">We could have used Jesus</p>`,
    outline_html: `<p><strong>Read Luke 5:4.</strong> Jesus instructs to go deeper — cast your nets again. Peter didn't want to, but he did. Net full — almost sank his boat and the boat that came to help him.</p>`,
    notes: "Read the passage before advancing.",
  },
  {
    position: 9,
    bg: "shore",
    html: `<h2 class="stage" data-stage="1">There may be more to our faith than what we have experienced so far&hellip;</h2><h2 class="stage" data-stage="2">&hellip;but experiencing it requires us to move beyond where we are.</h2>`,
    outline_html: `<p>There may be more to our faith than what we have experienced so far&hellip; &hellip;but experiencing it requires us to move beyond where we are.</p>`,
    notes: "One click — second line lands on its own.",
  },
  {
    position: 10,
    bg: "shore",
    html: "",
    outline_html: `<p><strong>Callback — glass-bottom boat.</strong> The boat ride taught me something I didn't understand until much later: the farther we moved from the shoreline, the more there was to see. Maybe that's true of many things. And on the other hand — it's possible to spend years around the water and never discover what's farther out.</p>`,
    notes: "Background only.",
  },
  {
    position: 11,
    bg: "shore",
    html: `<h2>Matthew 4:19</h2><p class="sub">A new meaning of fishing</p>`,
    outline_html: `<p><strong>Matthew 4:19.</strong> They left their fishing careers to become fishers of people. Maybe they weren't great fishermen — Jesus gave them a promotion. He elevated the concept of fishing: no longer fishers of fish, but fishers of men.</p>`,
    notes: null,
  },
  {
    position: 12,
    bg: "shore",
    html: `<h2>Jesus didn't just change their occupation. He changed their purpose.</h2>`,
    outline_html: `<p>Jesus didn't just change their occupation. He changed their purpose. Fishing became more than making a living — it became changing the world.</p>`,
    notes: null,
  },
  {
    position: 13,
    bg: "shore",
    html: `<h2>So &mdash; how do you catch a boatload of fish?</h2><p class="sub">Three answers</p>`,
    outline_html: `<p><strong>The question: how do you catch a boatload of fish?</strong> Three answers follow — cut the rope &middot; stop talking trash &middot; experience open water.</p>`,
    notes: null,
  },
  {
    position: 14,
    bg: "open",
    html: `<p class="kicker">Answer 1 of 3</p><div class="rule-line"></div><h2>Cut the Rope</h2><p class="sub">Stop fishing at the shore</p>`,
    outline_html: `<p><strong>Answer 1 — Cut the Rope.</strong> Stop fishing at the shore. You can't discover open water while tied to the dock.</p>`,
    notes: "THE BACKGROUND LAUNCHES HERE — beached boat becomes open water. Give it a beat before you speak.",
  },
  {
    position: 15,
    bg: "open",
    html: `<h2>Comfort has never launched a mission.</h2>`,
    outline_html: `<p>Comfort has never launched a mission. If comfort launched something, it would stop being comfortable. There has never been a great step of faith that didn't create some conflict. If there's no tension — you're probably still standing on the shore.</p>`,
    notes: null,
  },
  {
    position: 16,
    bg: "open",
    html: `<h2 class="sm">Most people don't fail because they don't care. They fail because they've never left the shoreline.</h2>`,
    outline_html: `<p>Most people don't fail because they don't care. They fail because they've never left the shoreline.</p><p>Then ask: what does someone's faith look like that has never left shallow water?</p>`,
    notes: null,
  },
  {
    position: 17,
    bg: "open",
    html: "",
    outline_html: `<p><strong>Story — my first fish.</strong> A perch, about the size of a crunchy taco. I wanted to grill it and invite all my friends over. First-fish excitement can be over-lived.</p>`,
    notes: "Background only.",
  },
  {
    position: 18,
    bg: "open",
    html: "",
    outline_html: `<p><strong>The fish were in deeper water.</strong> The miracle wasn't at the shore — it was waiting where Peter didn't want to go. Obedience often feels unreasonable until you see the catch. Peter wasn't lacking skill; he was lacking expectation. He'd proven he knew how to fish. Jesus wanted to teach him how to trust.</p>`,
    notes: "Background only.",
  },
  {
    position: 19,
    bg: "open",
    html: `<h2 class="sm">Faith goes deeper when we have something to learn instead of something to prove.</h2>`,
    outline_html: `<p>Faith goes deeper when we have something to learn instead of something to prove.</p>`,
    notes: null,
  },
  {
    position: 20,
    bg: "open",
    html: `<p class="kicker">Answer 2 of 3</p><div class="rule-line"></div><h2 class="sm">Stop Talking Trash About Deep Water Fishermen</h2><p class="sub">Learn from the people whose nets are already full</p>`,
    outline_html: `<p><strong>Answer 2 — Stop talking trash about deep water fishermen.</strong> Learn from the people whose nets are already full.</p>`,
    notes: null,
  },
  {
    position: 21,
    bg: "open",
    html: `<h2 class="sm">Criticism is often the language of people who never left the shore.</h2>`,
    outline_html: `<p>Criticism is often the language of people who never left the shore. Don't mock what you haven't experienced. God's calling is usually much clearer than our excuses — and clarity demands a decision.</p>`,
    notes: null,
  },
  {
    position: 22,
    bg: "open",
    html: `<h2 class="sm">The people that have been there are the ones that can take you there.</h2>`,
    outline_html: `<p>The people that have been there are the ones that can take you there. You can't take others to a place you've never been.</p><p>Learn from experienced fishermen: people want immediate results, the spotlight without the sacrifices, the miracle without leaving the shoreline, the catch without rowing into deep water.</p>`,
    notes: null,
  },
  {
    position: 23,
    bg: "open",
    html: `<h2 class="sm">The things no one sees bring about the results everyone wants.</h2>`,
    outline_html: `<p>The things no one sees bring about the results everyone wants.</p>`,
    notes: null,
  },
  {
    position: 24,
    bg: "open",
    html: `<div class="pairs"><div><div class="lab">Nobody sees</div><ul><li>the rowing</li><li>the preparation</li><li>the bait</li><li>the repairing of nets</li><li>the courage</li></ul></div><div class="arw">&rarr;</div><div class="out">They only see the fish.</div></div>`,
    outline_html: `<p><strong>Nobody sees</strong> the rowing, the preparation, the bait, the repairing of nets, the courage &rarr; they only see the fish.</p>`,
    notes: null,
  },
  {
    position: 25,
    bg: "open",
    html: `<div class="pairs"><div><div class="lab">Nobody sees</div><ul><li>prayers</li><li>Bible study</li><li>mentoring</li><li>inviting</li><li>teaching</li><li>serving</li></ul></div><div class="arw">&rarr;</div><div class="out">They only see the baptisms.</div></div>`,
    outline_html: `<p><strong>Nobody sees</strong> prayers, Bible study, mentoring, inviting, teaching, serving &rarr; they only see the baptisms.</p><p>Everybody wants the catch. Few people want the deep water.</p>`,
    notes: null,
  },
  {
    position: 26,
    bg: "open",
    html: `<h2>Everybody celebrates the fish. Nobody celebrates the rowing.</h2>`,
    outline_html: `<p>Everybody celebrates the fish. Nobody celebrates the rowing.</p>`,
    notes: null,
  },
  {
    position: 27,
    bg: "open",
    html: `<p class="kicker">Answer 3 of 3</p><div class="rule-line"></div><h2>Experience Open Water Fishing</h2><p class="sub">Learn the deep things</p>`,
    outline_html: `<p><strong>Answer 3 — Experience open water fishing.</strong> Learn the deep things.</p>`,
    notes: null,
  },
  {
    position: 28,
    bg: "open",
    html: "",
    outline_html: `<p><strong>Story — the pet lobster.</strong></p>`,
    notes: "Background only.",
  },
  {
    position: 29,
    bg: "open",
    html: `<h2 class="sm">Going out into the deep doesn't make you stronger. It reveals whether you trust the Captain.</h2>`,
    outline_html: `<p>Going out into the deep doesn't make you stronger. It reveals whether you trust the Captain. Faith grows where the shore disappears. An anchored boat by the shore is a very different experience than the open ocean.</p>`,
    notes: null,
  },
  {
    position: 30,
    bg: "open",
    html: `<h2>Boats tied to the same dock eventually bump into each other.</h2>`,
    outline_html: `<p>Boats tied to the same dock eventually bump into each other. Boats on a mission in open water have the space to grow and experience greater things.</p>`,
    notes: null,
  },
  {
    position: 31,
    bg: "open",
    html: `<p class="kicker">Closing</p><div class="rule-line"></div><ul><li>Dust off your tacklebox &mdash; Matt. 25:29</li><li>Use what God has made available &mdash; Deut. 6:4&ndash;9</li><li>Try new things &mdash; John 21:6</li></ul>`,
    outline_html: `<p><strong>Closing.</strong> Dust off your tacklebox (Matt. 25:29) &middot; use what God has made available (Deut. 6:4&ndash;9) &middot; try new things (John 21:6).</p>`,
    notes: null,
  },
  {
    position: 32,
    bg: "open",
    html: "",
    outline_html: `<p><strong>Callback — the ark.</strong> A boat can look perfectly safe sitting on dry ground — but that's not what it was built for.</p>`,
    notes: "Background only.",
  },
  {
    position: 33,
    bg: "open",
    html: `<h2>The tragedy is not ignorance. The tragedy is unused knowledge.</h2>`,
    outline_html: `<p>The tragedy is not ignorance. The tragedy is unused knowledge.</p>`,
    notes: null,
  },
  {
    position: 34,
    bg: "open",
    html: `<h2 class="stage" data-stage="1">The goal isn't simply to get people into the boat.</h2><h2 class="stage" data-stage="2">The goal is to get the boat into the water.</h2>`,
    outline_html: `<p>The goal isn't simply to get people into the boat. The goal is to get the boat into the water.</p><p>That's where you trust God.</p>`,
    notes: "One click — the punch line lands on its own. Then: that's where you trust God.",
  },
  {
    position: 35,
    bg: "open",
    html: `<h2>The church was never built to be a marina.</h2>`,
    outline_html: `<p>The church was never built to be a marina. A church can have a boat, maintain it, repair it, admire it, sit together in it — and still never launch.</p>`,
    notes: null,
  },
  {
    position: 36,
    bg: "open",
    html: "",
    outline_html: `<p><strong>Callback — glass-bottom boat, bring it home.</strong> When I got on that boat as a kid, I didn't know what was waiting farther out. I was already impressed by what I could see when we first got on. But the boat didn't stay there. It moved. And the farther we went, the more there was to see. Maybe that's the invitation Jesus is giving us.</p><p>Peter had already been fishing. Already worked. Already used his nets. But Jesus was about to show him something he had never experienced. The difference: Peter had to be willing to go where Jesus told him. Further. Deeper.</p>`,
    notes: "Background only.",
  },
  {
    position: 37,
    bg: "open",
    html: `<blockquote>What is Jesus waiting to show you that you will never experience from the shoreline?</blockquote>`,
    outline_html: `<p>What is Jesus waiting to show you that you will never experience from the shoreline?</p>`,
    notes: "Ask the room. Then: God didn't call us to admire the water. He called us to launch into it.",
  },
  {
    position: 38,
    bg: "open",
    html: `<h2>Deep water isn't a place. It's a decision.</h2>`,
    outline_html: `<p>Deep water isn't a place. It's a decision.</p>`,
    notes: null,
  },
  {
    position: 39,
    bg: "open",
    html: `<h2 class="sm">And maybe the greatest thing God still wants to do through your life is something you can't see from the shoreline.</h2>`,
    outline_html: `<p>And maybe the greatest thing God still wants to do through your life is something you can't see from the shoreline.</p>`,
    notes: "Final slide. Leave it up.",
  },
  {
    position: 40,
    bg: "open",
    html: "",
    outline_html: `<p><strong>Background only</strong> — invitation / closing prayer.</p>`,
    notes: null,
  },
];

/**
 * The Obvious — Deuteronomy 6:4–9, 20.
 *
 * DESIGN SYSTEM (agreed with Joe 2026-08-15):
 *  · Slide 1 is Joe's title artwork; it sets colors + type for everything.
 *  · Every other slide sits on the SAME vintage-parchment ground — no
 *    background changes mid-sermon, nothing for the room to wonder about.
 *  · Two type families only, both from the title art: Archivo (heavy caps
 *    display + spaced labels) and Newsreader (statements + questions).
 *  · Slides are ANCHORS, not captions: one per movement-beat, holding for
 *    minutes while the preacher talks. Nothing below ~44px at 1080p.
 *  · The FULL outline lives in outline_html — it is Joe's pulpit manuscript
 *    on the controller, kept in his own wording.
 */
const OBVIOUS_TITLE = `<img class="slide-image" src="/sermons/the-obvious/title.jpg" alt="The Obvious — the key to transformation is right under our nose. Deuteronomy 6:4–9, 20">`;

/** Every content slide: one ground, one panel, one breathing hairline. */
function ob(panelHtml: string): string {
  return `<div class="fill parchment"></div><div class="panel wide">${panelHtml}</div><div class="ambient-rule"></div>`;
}

const theObviousSlides: SeedSlideInput[] = [
  /* ---------------- opening ---------------- */
  {
    position: 1,
    html: OBVIOUS_TITLE,
    outline_html: `<p><strong>THE OBVIOUS</strong> — <em>The key to transformation is right under our nose.</em></p><p>It's strange how easily we can overlook the events of transformation simply because we stare at them every day.</p>`,
    notes: "Title up. Let it breathe through the welcome.",
  },
  {
    position: 2,
    html: ob(
      `<div class="statement">Sometimes the most difficult things to see are not the things that are hidden.</div>`,
    ),
    outline_html: `<p>Sometimes the <strong>most difficult things to see</strong> are not the things that are hidden.</p><p>&ndash; They're the things that <strong>become all too familiar.</strong></p><p>We can spend a lot of time thinking about <strong>what we need but don't have.</strong></p><p>&ndash; The hidden belief is that transformation is expensive, requires a lot of trouble.<br>&ndash; More money. More people. More talent. More opportunities. More resources.</p>`,
    notes: "The screen holds the setup. YOU land 'all too familiar.'",
  },
  {
    position: 3,
    html: ob(
      `<p class="kicker">What if&hellip;</p><div class="question">&hellip;we're overlooking what God has already put <strong>right in front of us?</strong></div>`,
    ),
    outline_html: `<p><strong>What if</strong> one of our biggest problems <strong>isn't what we don't have?</strong></p><p><strong>What if</strong> we're overlooking what God has already <strong>put right in front of us?</strong></p><p>How can something be right in front of us every day — but yet we never see what it could become?</p><p><strong>How do we miss what's right in front of us?</strong> We buy technology and immediately learn how it can entertain us. We discover a new restaurant and think about eating there. We get a new vehicle and think about where we can go. We meet somebody new and we start looking for what we have in common.</p><p>Nothing wrong with any of that.</p>`,
    notes: "Both 'what if' questions live here — deliver the first one before the slide's line.",
  },
  {
    position: 4,
    html: ob(
      `<p class="kicker">The question we rarely ask</p><div class="question">&ldquo;How could God use this for His purpose?&rdquo;</div>`,
    ),
    outline_html: `<p><strong>But what if</strong> there is another question we rarely ask?</p><p><strong>How could God use this for His purpose?</strong></p><p><strong>Is it possible</strong> that the place to start is by just using what we already have?</p>`,
    notes: "The anchor question of the whole sermon. It comes back at the end. Let it sit.",
  },

  /* ---------------- Moses: look around ---------------- */
  {
    position: 5,
    html: ob(
      `<p class="kicker">Deuteronomy 6:4&ndash;9</p><div class="scripture">Hear, O Israel: The LORD our God, the LORD is one. Love the LORD your God with all your heart and with all your soul and with all your strength. <em>These commandments that I give you today are to be on your hearts.</em> Impress them on your children. Talk about them when you sit at home and when you walk along the road, when you lie down and when you get up. Tie them as symbols on your hands and bind them on your foreheads. Write them on the doorframes of your houses and on your gates.</div>`,
    ),
    outline_html: `<p><strong>Moses told the Israelites, &ldquo;Look around, people.&rdquo;</strong></p><p>Background to Deut. — <strong>read Deut. 6:4&ndash;9.</strong></p><p><strong>Moses wasn't merely giving them information. He's teaching them to build a new perspective.</strong></p><p><strong>Don't confine</strong> God's Word to one religious moment. Surround yourself with reminders of it. Build it into your day. Build it into your house. Build it into your relationships. Build it into the raising of your children.</p>`,
    notes: "The verse is on the screen (your outline's instruction). Read it, then teach from it.",
  },
  {
    position: 6,
    html: ob(`<div class="mega">&ldquo;Look around, people.&rdquo;</div>`),
    outline_html: `<p>&ldquo;These commandments that I give you today are to be on your hearts.&rdquo; — <strong>Destination:</strong> the heart. <strong>The means:</strong> doorpost, hand, forehead, conversations, morning, evening, and roadway.</p><p>Your house? <strong>Use it.</strong> Your doorway? <strong>Use it.</strong> Your hands? <strong>Use them.</strong> Your forehead? <strong>Use it.</strong> Your conversations with your children? <strong>Use them.</strong> Walking down the road? <strong>Use that.</strong> Sitting around the house? <strong>Use that.</strong> Getting up in the morning? <strong>Use that.</strong> Going to bed? <strong>Use that.</strong></p><p>Moses isn't pointing them toward <strong>some extraordinary resource.</strong> He's saying: <strong>Look around.</strong> There's a door — write it there. You have children — talk to them. You're going somewhere — talk about it while you're walking. You're sitting around the house — talk about it there. You're getting ready for bed — there's another opportunity. You're waking up — there's another one.</p><p><strong>Moses is calling on us to turn ordinary events into a DELIVERY SYSTEM for the Word of God.</strong></p>`,
    notes: "This one anchor holds the entire 'use it' litany. The screen stays put; you deliver.",
  },
  {
    position: 7,
    html: ob(
      `<p class="kicker">Make the Word of God part of the</p><div class="mega">Architecture</div><div class="question">of your life.</div>`,
    ),
    outline_html: `<p>This wasn't: &ldquo;Remember to have a Bible lesson occasionally.&rdquo; It was much bigger.</p><p><strong>Make the Word of God part of the architecture of your life.</strong></p><p>Israel now possessed God's revealed instruction in a form that could be remembered, taught, repeated, written, displayed, and deliberately passed from one generation to another.</p>`,
    notes: "The landing of the Moses movement.",
  },

  /* ---------------- the question nobody is asking ---------------- */
  {
    position: 8,
    html: ob(
      `<p class="kicker">None of those events were new</p><div class="statement">What Moses changed was <strong>the purpose attached to them.</strong></div>`,
    ),
    outline_html: `<p><strong>There's a question nobody is asking: why would Moses have to tell them this?</strong></p><p><strong>Moses is commanding something that apparently wasn't happening automatically.</strong></p><p>They had doors before Moses mentioned doorposts. They had homes. They had children. They had conversations. They walked the roads. They woke up. They went to sleep.</p><p>None of those events were new. What Moses changed was <strong>the purpose attached to them.</strong></p>`,
    notes: null,
  },
  {
    position: 9,
    html: ob(
      `<div class="statement">Maybe we just haven't learned how to see the <strong>Kingdom possibilities</strong> in the resources we <strong>already have.</strong></div>`,
    ),
    outline_html: `<p><strong>Maybe our greatest Kingdom problem isn't that we don't have enough resources.</strong></p><p><strong>Maybe we just haven't learned how to see the Kingdom possibilities in the resources we already have.</strong></p>`,
    notes: "The thesis of the sermon, restated. Slow down.",
  },
  {
    position: 10,
    html: ob(
      `<p class="kicker">Obvious questions</p><div class="rows"><div><span class="q">What do I <strong>already</strong> have?</span></div><div><span class="q">Who do I <strong>already</strong> know?</span></div><div><span class="q">Where do I <strong>already</strong> go?</span></div><div><span class="q">What am I <strong>already</strong> good at?</span></div><div><span class="q">What conversations am I <strong>already</strong> having?</span></div></div>`,
    ),
    outline_html: `<p><strong>Obvious questions:</strong> What do I already have? Who do I already know? Where do I already go? What am I already good at? What technology am I already using? What conversations am I already having? At what places am I already hanging out?</p><p>Moses wanted the Israelites to build habits that would keep them seeing it over and over — because whatever isn't <strong>deliberately built</strong> into our lives eventually gets crowded out by everything that is.</p><p><strong>God didn't give Israel new things to do. He gave them new reasons (perspectives).</strong></p>`,
    notes: "Read a couple, let the room fill in the rest.",
  },
  {
    position: 11,
    html: ob(
      `<p class="kicker">The danger wasn't scarcity</p><div class="mega">Walking into abundance and going blind.</div>`,
    ),
    outline_html: `<p>The danger wasn't scarcity. The danger wasn't the enemy. The danger wasn't the wilderness.</p><p><strong>The danger was walking into abundance and going blind.</strong></p><p>The solution was, <strong>create new habits.</strong></p>`,
    notes: null,
  },

  /* ---------------- our habits reveal what gets our best ---------------- */
  {
    position: 12,
    html: ob(
      `<div class="question">Has the Kingdom become something we <strong>believe in</strong> without becoming something we <strong>build our lives around?</strong></div>`,
    ),
    outline_html: `<p><strong>Our habits reveal what gets our best.</strong> Habits also explain <strong>why we overlook the obvious.</strong> We naturally build habits around what matters to us.</p><p>&ndash; We don't have to remind ourselves constantly to <strong>check our phones.</strong><br>&ndash; We don't need a <strong>discipleship class to teach</strong> us to open Facebook.<br>&ndash; Nobody needs to call me on Thursday afternoon and say: <em>&ldquo;Joe, remember, you're supposed to eat supper tonight.&rdquo;</em></p><p>Here's what we do: we buy technology and immediately learn how it can entertain us. We find a new restaurant and start planning our next dinner. We get a new vehicle and we plan a road trip.</p><p>Our lives naturally organize themselves around things we have decided matter. And that's where the uncomfortable question creeps in:</p><p><strong>Has the Kingdom become something we believe in without it becoming something we build our lives around? It's present in belief but absent in life.</strong></p>`,
    notes: "The supper line is the laugh — let it land before the uncomfortable question.",
  },
  {
    position: 13,
    html: ob(
      `<div class="statement">Attach the things of God to things <strong>you're already doing.</strong></div>`,
    ),
    outline_html: `<p>Moses is saying: <strong>Build habits that keep God from becoming peripheral.</strong></p><p>There's an idea in leadership called a <em>keystone habit</em> — one small &ldquo;key&rdquo; habit that begins influencing other areas of your life. (Floss &gt; &ldquo;I'm disciplined, feel great&rdquo; &gt; kiss the wife &gt; wake up ready to face the next day&hellip;)</p><p>And when I read Deuteronomy 6, it's clear that <strong>Moses understood that principle</strong> a long time ago. He doesn't tell them, &ldquo;Once a year, have a really big spiritual event and remind yourselves of God.&rdquo; He says when you get up — talk about it. When you sit around the house — talk about it. When you're traveling — talk about it. When you go to bed — talk about it.</p><p><strong>Attach the things of God to things you're already doing.</strong></p><p>Because sometimes one small, repeated habit can begin changing the environment of an entire life — hence, <strong>TRANSFORMATION!</strong></p>`,
    notes: null,
  },
  {
    position: 14,
    html: ob(
      `<p class="kicker">Romans 12:2</p><div class="scripture">Don't live the way this world lives. <em>Let your way of thinking be completely changed.</em> Then you will be able to test what God wants for you. And you will agree that what he wants is right. His plan is good and pleasing and perfect.</div>`,
    ),
    outline_html: `<p>The Apostle Paul taught that <strong>true transformation comes from God by changing how you think.</strong></p><p>Romans 12:2 (NIrV) — on the screen.</p>`,
    notes: null,
  },

  /* ---------------- one question ---------------- */
  {
    position: 15,
    html: ob(
      `<p class="kicker">Imagine if we started asking one question</p><div class="question">&ldquo;How can I use this moment for the Kingdom?&rdquo;</div>`,
    ),
    outline_html: `<p>What if for the next week you developed one new &ldquo;keystone&rdquo; habit? Every time you pick up something, walk into some place, meet somebody — you see it as an opportunity and then ask:</p><p><strong>&ldquo;How can I use this moment for the Kingdom?&rdquo;</strong></p><p>The whole passage from Deut. is teaching Israel to <strong>train themselves to notice God in everyday, mundane events.</strong></p><p>Bought a car? How could I use this for the Kingdom? New computer? How could I use it for the Kingdom? Love drinking coffee somewhere every morning? How could God use that place? Good at woodworking? How could God use that? Have a home? How could this home bless someone? Know how to make videos (reels)? How could that communicate the Kingdom? Are you an awesome cook? Who could sit around your table?</p><p><strong>Maybe that's the event that can make a difference for God's Kingdom.</strong></p>`,
    notes: "Your repeated question, now as the practical challenge.",
  },
  {
    position: 16,
    html: ob(
      `<div class="statement">Don't miss what God can do through something <strong>you've stopped noticing.</strong></div>`,
    ),
    outline_html: `<p><strong>Don't miss what God can do through something you've stopped noticing.</strong></p><p>Some of our greatest Kingdom opportunities may be hiding in plain sight.</p><p>One last thought&hellip;</p>`,
    notes: null,
  },

  /* ---------------- don't miss the handoff ---------------- */
  {
    position: 17,
    html: ob(`<p class="kicker">Deuteronomy 6:20</p><div class="mega">Don't miss the handoff.</div>`),
    outline_html: `<p><strong>Don't miss the handoff.</strong> Immediately after the instructions about teaching, Moses starts talking about <strong>children and future generations.</strong></p><p>And later in the chapter comes the beautiful question: &ldquo;In the future, when your son asks you, &lsquo;What is the meaning of the stipulations, decrees and laws&hellip;?&rsquo;&rdquo; (Deut. 6:20) — <em>You tell them what God did in Egypt.</em></p><p>Moses isn't only worried about whether <strong>this generation knows.</strong> He's thinking about what happens with <strong>the next generation:</strong></p><p><strong>Every generation inherits something from the generation before it. Every generation is teaching the generation behind it — even when it doesn't realize it's teaching.</strong></p><p>Question: <strong>How are we helping the next generation know, discover, and appreciate who God is?</strong></p>`,
    notes: null,
  },
  {
    position: 18,
    html: ob(
      `<div class="statement">We may have <strong>more ways to communicate</strong> than any generation in history &mdash; and still fail to communicate <strong>the thing that matters most.</strong></div>`,
    ),
    outline_html: `<p>In 2026 we have: phones, tablets, televisions, computers, websites, social media, text messaging, email, video, podcasts, coffee shops, restaurants, vehicles, homes, workplaces, friendships, hobbies, community events&hellip;</p><p>The problem certainly isn't that we don't have enough opportunities to influence others.</p><p><strong>We may have more ways to communicate than any generation in history — and still fail to communicate the thing that matters most.</strong></p>`,
    notes: null,
  },
  {
    position: 19,
    html: ob(
      `<div class="statement stage" data-stage="1">The last time God told Israel to put something on a doorframe&hellip;</div><div class="mega stage" data-stage="2">It was blood.</div>`,
    ),
    outline_html: `<p>Imagine where the Israelites stood&hellip;</p><p><strong>The last time God told Israel to put something on a doorframe, it was blood.</strong> (Egypt)</p><p>And it was the difference between life and death.</p>`,
    notes: "One click. The second line lands by itself — give it room. Slow down here.",
  },
  {
    position: 20,
    html: ob(
      `<p class="kicker">God has always done His most important work on</p><div class="mega">Ordinary doorways.</div><div class="question">Claim your doorway for the Kingdom.</div>`,
    ),
    outline_html: `<p><strong>God has always done His most important work on ordinary doorways.</strong></p><p><strong>Claim your doorway for the Kingdom.</strong></p>`,
    notes: null,
  },
  {
    position: 21,
    html: ob(
      `<p class="kicker">Joshua 24:15</p><div class="scripture">&ldquo;<em>As for me and my house, we will serve the Lord.</em>&rdquo;</div>`,
    ),
    outline_html: `<p>Near the end of his life, Joshua gathers the people of Israel at Shechem. He challenges them to give up foreign idols and choose whom they will follow.</p><p>Joshua said, <strong>&ldquo;As for me and my house, we will serve the Lord.&rdquo;</strong> (Joshua 24:15)</p><p><strong>Are you ready to reclaim your doorpost for the Kingdom?</strong> Walks, restaurants, cars, mornings, nights, etc.</p>`,
    notes: null,
  },
  {
    position: 22,
    html: ob(
      `<p class="kicker">The challenge</p><div class="nums"><div><span class="n">1</span><span class="t">Start taking notice of the daily events where transformation is hidden.</span></div><div><span class="n">2</span><span class="t">Build one &ldquo;keystone&rdquo; habit for the Kingdom and start seeing God appear in your life.</span></div></div>`,
    ),
    outline_html: `<p><strong>Final challenge:</strong></p><p>1. Start taking notice of the daily events where transformation is hidden.</p><p>2. Build one &ldquo;keystone&rdquo; habit for the Kingdom and start seeing God appear in your life.</p>`,
    notes: "Leave this up through the close.",
  },
  {
    position: 23,
    html: OBVIOUS_TITLE,
    outline_html: `<p><strong>Title screen</strong> — invitation / closing prayer.</p>`,
    notes: "Back to the title for the invitation.",
  },
];

/**
 * Knowledge — Joe supplied eight finished slide images; they ARE the deck.
 * Nothing is composed here. Each slide's outline_html is the text read off
 * that image, so the controller carries the lesson while the screen shows
 * the artwork exactly as designed.
 */
const theKnowledgeSlides: SeedSlideInput[] = [
  {
    position: 1,
    html: imageSlide("knowledge", 1, "Knowledge Begins with Simple Truths — Hebrews 6:1"),
    outline_html: `<p><strong>Knowledge Begins with Simple Truths</strong></p><p>Hebrews 6:1</p>`,
    notes: "Title. Let it hold through the introduction.",
  },
  {
    position: 2,
    html: imageSlide("knowledge", 2, "Knowledge Deepens Through Experience — James 1:2-4, I Corinthians 2:9-10"),
    outline_html: `<p><strong>Knowledge Deepens Through Experience</strong></p><p>James 1:2&ndash;4</p><p>I Corinthians 2:9&ndash;10</p>`,
    notes: "Read both passages before advancing.",
  },
  {
    position: 3,
    html: imageSlide("knowledge", 3, "Wisdom Keys For Bible Knowledge — Lesson 1: Knowledge Is Timeless. Lesson 2: Knowledge Is Transferrable."),
    outline_html: `<p><strong>Wisdom Keys For Bible Knowledge</strong></p><p><strong>Lesson 1 — Knowledge Is Timeless.</strong> Everything we learn is foundational. It has tremendous value for today. However, if we build on it, its value for the future is priceless. Bible knowledge is not static by design; what God teaches us is meant to keep unfolding.</p><p><strong>Lesson 2 — Knowledge Is Transferrable.</strong> Jesus taught us truths that invariably carry countless principles. While Jesus' teachings may each focus on a specific point, the wisdom in His teachings have many applications.</p>`,
    notes: "Two lessons on one slide — take them one at a time.",
  },
  {
    position: 4,
    html: imageSlide("knowledge", 4, "Bible Truths Do Not Stand Alone"),
    outline_html: `<p><strong>Bible Truths Do Not Stand Alone</strong></p><p>&middot; It's not about being right.</p><p>&middot; Bible knowledge is intended to be broad in application.</p><p>&middot; If you miss the principle, then you'll miss the truth.</p>`,
    notes: null,
  },
  {
    position: 5,
    html: imageSlide("knowledge", 5, "Five tips for knowledge and principles."),
    outline_html: `<p><strong>Five tips for knowledge and principles.</strong></p><p>1. Bible knowledge is not meant to stay private.</p><p>2. Principles outlast specific situations.</p><p>3. Application multiplies understanding.</p><p>4. Strength comes through shared knowledge.</p><p>5. Knowledge always points to the Greater Teacher.</p>`,
    notes: "Five tips — this slide holds through all of them.",
  },
  {
    position: 6,
    html: imageSlide("knowledge", 6, "Learning where and how to apply principles is the key to peace."),
    outline_html: `<p><strong>Learning where and how to apply principles is the key to peace.</strong></p>`,
    notes: null,
  },
  {
    position: 7,
    html: imageSlide("knowledge", 7, "Learning Principles Is Like Learning A Thousand Lessons"),
    outline_html: `<p><strong>Learning Principles Is Like Learning A Thousand Lessons</strong></p>`,
    notes: null,
  },
  {
    position: 8,
    html: imageSlide("knowledge", 8, "Reflections"),
    outline_html: `<p><strong>Reflections:</strong></p><p>&middot; What God teaches you is not just for you.</p><p>&middot; Principles are stronger than particulars.</p><p>&middot; Shared knowledge multiplies its impact.</p><p>&middot; Christ is the ultimate model for transferrable knowledge.</p>`,
    notes: "Closing reflections. Leave it up through the invitation.",
  },
];

/**
 * The Jesus Test (Lesson 1) — Joe's finished slide images, served from
 * public/sermons/the-jesus-test/slides/NN.jpg, where NN is Joe's slide number
 * from his manuscript.
 * 4:3 slides are fitted whole inside the 16:9 frame (soft blurred fill at the sides).
 */
const theJesusTestSlides: SeedSlideInput[] = [
  {
    position: 1,
    html: imageSlide("the-jesus-test", 1, "Hold On to What Is Good — Open to every good gift. Anchored in Christ."),
    outline_html: `<p><strong>Hold On to What Is Good</strong></p><p>Video: &ldquo;God Is Speaking&rdquo; by Joseph The Dreamer. God&rsquo;s voice is everywhere &mdash; the noise drowns it out.</p><p>God is still speaking. God is still reaching. God is still working in unexpected places and unexpected people.</p><p><strong>God&rsquo;s voice is not the only voice we hear.</strong></p><p>Series: Oct 11 Ask Better Questions &middot; Oct 18 With All His Might &middot; Oct 25 Hope For The Family.</p><p>This month is about learning to recognize what is good &mdash; another tradition, teacher, song, book, conversation, even someone we strongly disagree with. We don&rsquo;t have to endorse everything to recognize something true.</p><p>Two extremes: accept everything, reject everything. Neither requires discernment.</p>`,
    notes: "Title. Hold through the opening video and the series introduction. Weekly reminder: anything mentioned this month is offered to learn from and evaluate, not as a blanket endorsement.",
  },
  {
    position: 2,
    html: imageSlide("the-jesus-test", 2, "System — How can I reach God?"),
    outline_html: `<p><strong>System &mdash; &ldquo;How can I reach God?&rdquo;</strong></p><p>Every culture asks the same questions: Who is God? Why am I here? What is wrong with us? What happens when I die? How do I get to God?</p><p>The answers have produced systems: meditation, discipline, ritual, pilgrimage, prescribed prayers, moral achievement, enlightenment, self-improvement. Not mocking any of them. People are searching.</p><p>Three out of four people on earth identify with some religion. The search is as alive as it was in Athens.</p><p><strong>SYSTEM asks: What must I do to reach God? The Gospel asks: What has God done to reach me?</strong></p>`,
    notes: "Pew Research Center, June 2025 (world figures for 2020): Christians 2.3 billion (28.8%), Muslims 2.0 billion (25.6%), no religion 1.9 billion (24.2%), Hindus 1.2 billion (14.9%), Buddhists 324 million (4.1%), Jews 14.8 million (0.2%). Muslims grew fastest, mostly through births; the unaffiliated grew 270 million and this one is switching — for every adult who joined a religion, 3.2 left one. Christians grew 5.6%; share slipped from 30.6% to 28.8%. In 2020, 30.7% of Christians lived in sub-Saharan Africa. Say the year if you quote a number.",
  },
  {
    position: 3,
    html: imageSlide("the-jesus-test", 3, "Savior — God is coming to us. John 1:14"),
    outline_html: `<p><strong>Savior &mdash; &ldquo;God is coming to us.&rdquo;</strong></p><p>John 1:14 &mdash; The Word became flesh and made his dwelling among us.</p><p>Religion often begins with humanity reaching upward. The Gospel begins with God reaching downward.</p><p>Ephesians 2:8&ndash;9. Obedience still matters &mdash; but our response did not create God&rsquo;s grace.</p><p>Philippians 2:5&ndash;8. Jesus came down, became a servant, humbled himself, went to the cross.</p><p><strong>At the center of Christianity is not a man climbing a throne. It is God stepping down from one.</strong></p><p>Not merely: Do you admire Jesus? But: Who is Jesus? Hold that thought.</p><p>Jesus didn&rsquo;t enter a world where everybody believed the same thing. Neither did Abraham, Moses, Daniel, or Paul.</p>`,
    notes: null,
  },
  {
    position: 4,
    html: imageSlide("the-jesus-test", 4, "The voices have changed. The challenge has not."),
    outline_html: `<p><strong>The voices have changed. The challenge has not.</strong></p><p>Move quickly through Bible history:</p><p><strong>Abraham</strong> &mdash; called out of a world of other gods; had to decide which voice to trust.</p><p><strong>Moses / Israel</strong> &mdash; Egypt, Pharaoh, Egyptian gods; later Canaanite gods.</p><p><strong>Daniel</strong> &mdash; Babylon: new culture, new gods, new values, pressure to conform.</p><p><strong>Jesus</strong> &mdash; Pharisees, Sadducees, Roman culture, competing interpretations of faithfulness.</p><p><strong>Paul</strong> &mdash; walks into Athens.</p><p><strong>God&rsquo;s people have never lived without competing voices.</strong></p><p>Every generation has to decide which voice it will trust. The names change. The cultures change. The technology changes. The challenge doesn&rsquo;t.</p><p>Acts 17:16 &mdash; Athens was &ldquo;full of idols,&rdquo; full of philosophers, full of religious ideas. Acts 17:21 &mdash; they spent their time &ldquo;talking about and listening to the latest ideas.&rdquo; Sounds familiar.</p><p><strong>Athens had more gods than anyone could count and more ideas than anyone could absorb.</strong></p><p>What does Paul do?</p>`,
    notes: "Luke’s word for “full of idols” (kateidolos) appears nowhere else in classical Greek. Busts of Hermes stood “at every corner,” and the Acropolis was crowned with temples and a giant bronze Athena; by Paul’s day Athens lived on as a university town and a museum to its past. Two rival philosophies argued with Paul in the marketplace: Epicureans (pursue pleasure and peace of mind; the gods stay out of it) and Stoics (reason and fate govern everything). Different answers to the same big questions — slide 02 all over again.",
  },
  {
    position: 5,
    html: imageSlide("the-jesus-test", 5, "Paul didn’t run from the voices. He brought Jesus into the conversation."),
    outline_html: `<p><strong>Paul didn&rsquo;t run from the voices. He brought Jesus into the conversation.</strong></p><p>Acts 17 &mdash; very important to the whole series. Paul is greatly distressed by the idols (17:16): he has convictions. But he doesn&rsquo;t run &mdash; he reasons daily in the synagogue and the marketplace (17:17).</p><p>He observes. He listens. He reasons. He engages. &ldquo;I see that in every way you are very religious.&rdquo; He notices the altar: TO AN UNKNOWN GOD (17:22&ndash;23).</p><p>He quotes their poets: &ldquo;We are his offspring&rdquo; (17:28).</p><p><strong>Paul could recognize truth in their culture without accepting everything their culture believed.</strong></p><p>Paul&rsquo;s pattern: listened &middot; recognized &middot; tested &middot; redirected &mdash; and brought it to Jesus and the resurrection (17:30&ndash;31).</p><p>The results were mixed (17:32&ndash;34): some sneered, some wanted to hear more, a few believed &mdash; Dionysius and Damaris.</p><p>Athens had its voices. We have ours.</p>`,
    notes: "Scholars trace “We are his offspring” to the Greek poets Aratus or Cleanthes. Paul didn’t need everyone to agree to have done the right thing.",
  },
  {
    position: 6,
    html: imageSlide("the-jesus-test", 6, "The challenge isn’t finding a voice. It’s knowing which voices to trust."),
    outline_html: `<p><strong>The challenge isn&rsquo;t finding a voice. It&rsquo;s knowing which voices to trust.</strong></p><p>Our Athens fits in our pocket: YouTube, Facebook, TikTok, podcasts, television, politics, preachers, churches, teachers, influencers, algorithms.</p><p>We don&rsquo;t suffer from lack of information. We suffer from an abundance of voices &mdash; and they&rsquo;re at home, not only overseas.</p><p><strong>The problem isn&rsquo;t that the world has nothing to say about God. The problem may be that the world has so much to say about God.</strong></p><p>Wrong people sometimes say true things. Good people sometimes say wrong things. Deciding WHO we listen to isn&rsquo;t enough &mdash; we have to learn HOW to listen.</p><p>Sometimes we draw the circle very tightly: &ldquo;Church of Christ? One of us?&rdquo; The New Testament gives us a deeper center. Tradition, culture, my experience, my opinion, even a respected teacher can&rsquo;t be the center. Something has to stay fixed.</p>`,
    notes: "Pew Religious Landscape Study 2023–24: Christians 62% of U.S. adults, unaffiliated 29%; non-Christian faiths 4.7% (2007) to 7.1% — small, don’t overstate. The bigger shift is mix-and-match spirituality: 2018 Pew, about six in ten American adults hold at least one “New Age” belief, common among churchgoers too. Yet 83% still believe in God or a universal spirit. Spiritual hunger, not only unbelief.",
  },
  {
    position: 7,
    html: imageSlide("the-jesus-test", 7, "Jesus must remain at the center — 1 John 4:2"),
    outline_html: `<p><strong>Jesus must remain at the center.</strong></p><p>1 John 4:1&ndash;3 &mdash; &ldquo;Every spirit that acknowledges that Jesus Christ has come in the flesh is from God.&rdquo;</p><p>John does NOT say, believe every voice. He doesn&rsquo;t say, be afraid of every voice. He says: TEST.</p><p>The Jesus Test: What does this teaching do with Jesus? Not &ldquo;do they mention Jesus?&rdquo; Not &ldquo;do they admire Jesus?&rdquo;</p><p><strong>The Jesus Test isn&rsquo;t, &ldquo;Do you admire Jesus?&rdquo; The question is, &ldquo;Who is Jesus?&rdquo;</strong></p><p>1 Corinthians 15:3&ndash;4 &mdash; of first importance: Christ died for our sins, was buried, was raised. Scripture itself recognizes a center.</p><p>Three questions when I hear something: What does it say about Jesus? Does it lead me toward following Jesus? Does it line up with what Jesus taught?</p><p>Tradition, culture, teachers, experience, opinions, religion &mdash; all of it gets brought back to Jesus. Once he is secure at the center, maybe I don&rsquo;t have to be so frightened of listening.</p>`,
    notes: "“Spirits” = the inspiration behind prophets and teachers; the error John faced denied Jesus truly came as a human being (the letter never names it — say it that way). “Has come in the flesh” is perfect tense: his real humanity, death, and resurrection. 1 John 4:15 widens the door. Bede: confession is “not by tongue but by deeds, not by sounding but by loving.”",
  },
  {
    position: 8,
    html: imageSlide("the-jesus-test", 8, "How do we remain open without becoming critical?"),
    outline_html: `<p><strong>How do we remain open without becoming critical?</strong></p><p>One of the big questions of this whole series.</p><p>Two dangers: CLOSED &mdash; &ldquo;I already know they&rsquo;re wrong.&rdquo; CRITICAL &mdash; &ldquo;I am listening mainly to find what&rsquo;s wrong.&rdquo; Neither is discernment.</p><p><strong>A critical spirit listens for what to reject. A discerning spirit listens carefully enough to recognize what is true.</strong></p><p>Can I listen to someone I disagree with? Can I hear one true thing without endorsing everything? Paul did. Can I recognize God&rsquo;s truth somewhere I didn&rsquo;t expect to find it?</p><p>Being open doesn&rsquo;t mean being gullible. Being discerning doesn&rsquo;t mean being suspicious. We need both openness and an anchor.</p>`,
    notes: null,
  },
  {
    position: 9,
    html: imageSlide("the-jesus-test", 9, "Test it. Keep what is good. Leave what isn’t. — 1 Thessalonians 5:21–22"),
    outline_html: `<p><strong>Test it. Keep what is good. Leave what isn&rsquo;t.</strong></p><p>1 Thessalonians 5:19&ndash;22. Paul is specifically talking about prophecy &mdash; don&rsquo;t stretch the text without saying so. He doesn&rsquo;t say believe it all; he doesn&rsquo;t say shut it all down. He says: TEST IT.</p><p>Picture testing metal: not destroying it, not accepting it because it shines &mdash; examining it to discover what it really is.</p><p>TEST IT &mdash; is it true? does it agree with Christ? what fruit does it produce? KEEP WHAT IS GOOD &mdash; don&rsquo;t throw away truth because of where you found it. LEAVE WHAT ISN&rsquo;T &mdash; I don&rsquo;t have to swallow the whole package.</p><p><strong>You don&rsquo;t have to accept everything someone says in order to receive something good from them.</strong></p><p>Truth doesn&rsquo;t become false because it came from somebody outside our circle.</p>`,
    notes: null,
  },
  {
    position: 10,
    html: imageSlide("the-jesus-test", 10, "Discernment isn’t about finding something to reject. It’s about recognizing what is good."),
    outline_html: `<p><strong>Discernment isn&rsquo;t about finding something to reject. It&rsquo;s about recognizing what is good.</strong></p><p>Paul didn&rsquo;t merely say reject what is evil. He first said: hold on to what is GOOD.</p><p>Widen the circle: Christians outside our tradition, songs, books, churches doing things we could learn from, people who disagree with us who still see something we&rsquo;ve missed.</p><p><strong>We don&rsquo;t have to surrender our convictions in order to listen. And we don&rsquo;t have to reject a person in order to disagree with them.</strong></p><p>Friends in the faith: start with what we share, be honest about where we disagree, keep studying together. Embrace the greater. Talk through the lesser. Jesus belongs at the center.</p><p><strong>Closing story &mdash; Chaplain Emil Kapaun, Korea, 1950&ndash;51.</strong></p><p>Army chaplain from a Kansas farm town. Unsan, Nov 1&ndash;2, 1950: moved under fire to comfort the wounded, refused to escape, stayed with the men who couldn&rsquo;t walk; captured. In the Pyoktong camp he foraged for food, boiled clean water, washed clothes, cleansed wounds, led prayer at night.</p><p>Easter 1951: purple stole, led dozens of prisoners to the ruins of an old church &mdash; &ldquo;men of different faith, perhaps some men of no faith &mdash; sang the Lord&rsquo;s Prayer.&rdquo; Died May 23, 1951: &ldquo;I&rsquo;m going where I&rsquo;ve always wanted to go.&rdquo; Blessed the guards: &ldquo;Forgive them, for they know not what they do.&rdquo; Medal of Honor, April 11, 2013.</p><p><strong>When everything else is stripped away, what&rsquo;s left is Jesus. That&rsquo;s the center. That&rsquo;s where we test from.</strong></p><p>SYSTEM &mdash; &ldquo;How can I reach God?&rdquo; &rarr; SAVIOR &mdash; &ldquo;God is coming to us.&rdquo; Paul walked into Athens; he didn&rsquo;t run. And now we walk into our Athens.</p>`,
    notes: "Stay on this slide through the Kapaun story. Then advance to the closing title.",
  },
  {
    position: 11,
    html: imageSlide("the-jesus-test", 11, "Hold On to What Is Good — Open to every good gift. Anchored in Christ."),
    outline_html: `<p><strong>Three things to remember</strong></p><p><strong>Jesus is the center. &rarr; Test what you hear. &rarr; Hold on to what is good.</strong></p><p><strong>If Jesus is firmly at the center, we don&rsquo;t have to be afraid of the noise around us.</strong></p><p>We can listen. We can test. We can learn. We can disagree. And when we discover something genuinely good &mdash; hold on to it.</p><p>Invitation.</p>`,
    notes: "Back to the title for the invitation.",
  },
];

/**
 * Ask Better Questions (Lesson 2) — Joe's finished 16:9 slide images, served
 * from public/sermons/ask-better-questions/slides/NN.jpg. Slide 01 is the
 * series title; the outline text on each slide is Joe's own notes.
 */
const askBetterQuestionsSlides: SeedSlideInput[] = [
  {
    position: 1,
    html: imageSlide("ask-better-questions", 1, "Hold On to What Is Good — Open to every good gift. Anchored in Christ."),
    outline_html: `<p><strong>Slide &mdash; We are in a series, Hold On To What Is Good.</strong></p>`,
    notes: "Series title.",
  },
  {
    position: 2,
    html: imageSlide("ask-better-questions", 2, "1 Thessalonians 5:21–22 (ESV) — but test everything; hold fast what is good. Abstain from every form of evil."),
    outline_html: `<p><strong>Slide &mdash; 1 Thessalonians 5:21</strong></p>`,
    notes: null,
  },
  {
    position: 3,
    html: imageSlide("ask-better-questions", 3, "Lesson 2 — Ask Better Questions"),
    outline_html: `<p><strong>Slide &mdash; Today&rsquo;s lesson, Ask Better Questions.</strong></p><p>Kids go through a phase and ask why, how, what&hellip;</p><p>Marriage &mdash; you asked the right questions and she married you.</p><p>Aren&rsquo;t you glad that someone before you asked better questions? Holidays, more dessert choices. Transportation &mdash; is there something better than a wagon, from cars to cars with A/C.</p><p><strong>History &mdash; we enjoy wonderful things because others dared to ask better questions:</strong></p><p><strong>1. Alexander Fleming</strong> &mdash; penicillin (1928). Noticed that mold had killed bacteria in one of his cultures. Instead of simply discarding the sample, <strong>he investigated</strong> what had happened.</p><p><strong>2. Isaac Newton</strong> &mdash; gravity. Sat in the garden of his family home and saw an apple fall straight down, rather than sideways or up. Wondered why it always fell toward the Earth&rsquo;s center &mdash; the start of his law of universal gravitation.</p><p><strong>3. Albert Einstein</strong> &mdash; relativity (1905). Explored questions about light, motion, space, and time. Imagined <strong>what it would be like</strong> to travel alongside a beam of light. His willingness to <strong>question established assumptions</strong> helped transform physics.</p><p>Is there something to be learned by asking a better question?</p>`,
    notes: "Hold on the title through the opening stories and the three examples.",
  },
  {
    position: 4,
    html: imageSlide("ask-better-questions", 4, "Proverbs 18:15 (ESV) — An intelligent heart acquires knowledge, and the ear of the wise seeks knowledge."),
    outline_html: `<p><strong>Slide &mdash; Proverbs 18:15 says it beautifully:</strong></p><p><em>&ldquo;The heart of the discerning acquires knowledge, for the ears of the wise seek it out.&rdquo;</em> (NIV)</p>`,
    notes: "Notes are the NIV; the slide is the ESV.",
  },
  {
    position: 5,
    html: imageSlide("ask-better-questions", 5, "The posture of wisdom is, “Let me understand this better.”"),
    outline_html: `<p>The posture of wisdom is not, <em>&ldquo;Let me find what is wrong with this.&rdquo;</em></p><p><strong>It is, &ldquo;Let me understand this better.&rdquo;</strong></p><p>Wisdom is <strong>curious</strong> before it is critical.</p><p>Wisdom <strong>begins</strong> by asking, &ldquo;What can I learn?&rdquo;</p><p><strong>There&rsquo;s a difference between being critical vs seeking.</strong></p><p>Matthew 6:33 &mdash; Seek first the Kingdom of God. In Spanish, &ldquo;buscar.&rdquo;</p><p>Illustration: my dad told me to go get the garden hoe from the tool shed &mdash; not motivated, not likely to find it.</p><p>Illustration: Christmas presents under the tree, Ofilia &mdash; so motivated she kept looking until she found out what was inside.</p><p><strong>Whoever really wants to find something seeks it out, and finds it. Seek first the kingdom &mdash; God will make sure you find it.</strong></p>`,
    notes: null,
  },
  {
    position: 6,
    html: imageSlide("ask-better-questions", 6, "Acts 17:11 (ESV) — Now these Jews were more noble than those in Thessalonica; they received the word with all eagerness, examining the Scriptures daily to see if these things were so."),
    outline_html: `<p><strong>Acts 17:11 &mdash; The Bereans</strong></p><p>They &ldquo;received the message with great eagerness and examined the Scriptures every day to see if what Paul said was true.&rdquo;</p><p>They were <strong>open enough to listen</strong> and <strong>grounded enough to examine</strong>.</p><p>&ldquo;Questioning the preacher was called noble.&rdquo;</p><p>Nobody in that church got lectured for asking.</p>`,
    notes: "These Jews stood out because other Jews were not like this.",
  },
  {
    position: 7,
    html: imageSlide("ask-better-questions", 7, "A faith that welcomes questions isn’t weaker."),
    outline_html: `<p><strong>A faith that welcomes questions isn&rsquo;t weaker.</strong> (It&rsquo;s Berean.) Being informed!</p><p>These Jews stood out because other Jews were not like this.</p><p><strong>What team would you pick?</strong></p><p>Is this a practice that you incorporate in your spiritual journey? Ask better questions &middot; ask deeper questions &middot; seek to understand.</p><p>Questions lead to <strong>conversations</strong>, to <strong>investigating</strong>, to <strong>sharing</strong>.</p><p>Someone in the kingdom gets blessed.</p>`,
    notes: null,
  },
  {
    position: 8,
    html: imageSlide("ask-better-questions", 8, "God Came Near — Max Lucado"),
    outline_html: `<p><strong>God Came Near</strong> by Max Lucado</p>`,
    notes: null,
  },
  {
    position: 9,
    html: imageSlide("ask-better-questions", 9, "It — Craig Groeschel"),
    outline_html: `<p><strong>It</strong> by Craig Groeschel</p>`,
    notes: null,
  },
  {
    position: 10,
    html: imageSlide("ask-better-questions", 10, "Life On Purpose — Jeff Little, Milestone Church"),
    outline_html: `<p><strong>Life On Purpose</strong> by Jeff Little</p>`,
    notes: null,
  },
  {
    position: 11,
    html: imageSlide("ask-better-questions", 11, "Life On Purpose, a study in Colossians — seven weeks"),
    outline_html: `<p>Life On Purpose &mdash; a study in Colossians, seven weeks: Christ in You &middot; Your Thinking &middot; Your Relationships &middot; Your Peace &middot; Your Family &middot; Your Work &middot; Make the Most of Every Opportunity.</p>`,
    notes: null,
  },
];

/**
 * With All His Might (Lesson 3) — Joe's finished 16:9 slide images, served
 * from public/sermons/with-all-his-might/slides/NN.jpg. Slide 01 is the lesson
 * title; each slide's outline text is Joe's own notes. The audio and video
 * clips (The Heart of Worship; the 2026 celebration clip) are played by Joe
 * and are not hosted here.
 */
const withAllHisMightSlides: SeedSlideInput[] = [
  {
    position: 1,
    html: imageSlide("with-all-his-might", 1, "Lesson 3 — With All His Might"),
    outline_html: `<p><strong>Lesson 3: With All His Might &mdash; 2 Samuel 6:14</strong></p><p>Current series: Hold On To What Is Good &mdash; 1 Thessalonians 5:21.</p><p>Key for implementing 1 Thessalonians 5:21 &rarr; <strong>The Jesus Test</strong>.</p>`,
    notes: "Lesson title.",
  },
  {
    position: 2,
    html: imageSlide("with-all-his-might", 2, "The Jesus Test — Spiritual growth is learning to make choices that continually move us closer to Jesus."),
    outline_html: `<p><strong>What is The Jesus Test?</strong></p><p>&bull; <strong>Is Jesus truly at the center?</strong></p><p>&bull; <strong>Does it lead me toward following Jesus?</strong></p><p>&bull; <strong>Does it line up with what Jesus taught?</strong></p><p>The people in Jesus&rsquo; day were faced with these challenges:</p><p>John 6:29 &mdash; the work that God requires is to believe in the One he sent.</p><p>Luke 9:50 &mdash; John tried to stop someone from casting out demons in Jesus&rsquo; name, but Jesus said, &ldquo;Do not stop him, for whoever is not against you is for you.&rdquo; The disciples were focused on who belonged to their group. Jesus was focused on whose name was being honored.</p><p>Everything that we receive as good for our lives must point to Jesus.</p><p><strong>Spiritual growth is learning to make choices that continually move us closer to Jesus.</strong></p><p>If following Jesus is our destination, then what we focus on determines the direction we travel.</p>`,
    notes: null,
  },
  {
    position: 3,
    html: imageSlide("with-all-his-might", 3, "When we lose sight of the purpose, we begin protecting a routine."),
    outline_html: `<p><strong>The more we can stay focused on the important things, the more what we&rsquo;re doing makes sense.</strong></p><p>&bull; If we lose our focus, other things take over.</p><p>&bull; <strong>When we lose sight of the purpose, we begin protecting the routine.</strong> Routine becomes the way of doing things when focus is lost or absent. Before long, HOW we do things becomes more important than WHY we do them.</p><p>&bull; Focus is important because it reminds us of the big picture.</p><p>This is the principle Paul is talking about in 1 Thessalonians 5:21: <strong>Test &rarr; Hold &rarr; Leave</strong>. Discernment was not a new challenge for God&rsquo;s people.</p><p>Sometimes we become so concerned about HOW we worship that we lose sight of WHO we&rsquo;re worshiping. That&rsquo;s exactly the tension in 2 Samuel 6.</p><p><strong>Take notice of David&rsquo;s worship and celebration &mdash; 2 Samuel 6.</strong></p><p>Background: the Ark of the Covenant was the single most sacred artifact in Israelite history &mdash; the earthly footstool of Yahweh, with God&rsquo;s presence over the Mercy Seat between the two cherubim. Inside: the two stone tablets (and a jar of manna and Aaron&rsquo;s budded staff). Once a year the High Priest alone sprinkled blood on the Mercy Seat. The Ark led Israel in the wilderness, parted the Jordan, and brought down Jericho &mdash; <strong>God was fighting for them.</strong></p><p>6:1 &mdash; David chose 30,000 men to move the Ark. 6:5 &mdash; David and all Israel were celebrating <strong>with all their might</strong> before the Lord, with songs, harps, lyres, tambourines, sistrums and cymbals. Enthusiasm matters, but so does honoring God&rsquo;s instructions. The Ark ended up temporarily at the household of Obed-Edom. 6:12&ndash;14 (three months later).</p><p>David wasn&rsquo;t celebrating because everything was going his way. He was celebrating because God&rsquo;s presence was coming home.</p><p><strong>David&rsquo;s worship was expressive, but it wasn&rsquo;t aimless. His celebration had a center &mdash; and that center was God.</strong></p><p>Here&rsquo;s a 2026 clip version of what celebrating God looks like &mdash; very similar to Israel &ldquo;celebrating with all their might.&rdquo; <strong>[Video clip]</strong></p>`,
    notes: "Ark detail from the lesson notes: the Ark sat at the epicenter of Israel’s spiritual, national, and physical lives. Hold on this slide through the 2 Samuel 6 background and the video clip.",
  },
  {
    position: 4,
    html: imageSlide("with-all-his-might", 4, "David didn’t just write about God’s greatness. He celebrated it."),
    outline_html: `<p>What David demonstrated in his worship, the Psalms repeatedly invite God&rsquo;s people to experience: Psalms 95, 96, 99, 100, 101, 103.</p><p><strong>Psalm 149:3</strong> &mdash; &ldquo;Let them praise his name with dancing, making melody to him with tambourine and lyre!&rdquo;</p><p><strong>Psalm 150:4</strong> &mdash; &ldquo;Praise him with tambourine and dance; praise him with strings and pipe!&rdquo;</p><p><strong>David didn&rsquo;t just write about God&rsquo;s greatness. He celebrated it.</strong></p>`,
    notes: null,
  },
  {
    position: 5,
    html: imageSlide("with-all-his-might", 5, "When we recognize God’s goodness, praise becomes a natural response."),
    outline_html: `<p><strong>How expressive are you when you&rsquo;re truly joyful?</strong></p><p><strong>Nobody has to teach us how to celebrate something that truly matters to us.</strong> Reach a diet goal. Football team wins a big game. Your baby takes his or her first step.</p><p>Emotions can serve a good purpose. When we celebrate something good: hugs, clapping hands, raised voices, moving with joy. We naturally express what genuinely excites us &mdash; why should our joy in God be any different? Worship brings physical movement, emotion, and words together to communicate something on a new level.</p><p><strong>Some people are naturally expressive. Others are more reserved. But everyone has something to celebrate when they recognize God&rsquo;s goodness.</strong></p><p>What do you feel when you encounter God&rsquo;s goodness? Celebrate? Thankful? (How do you express it?) Would God&rsquo;s kingdom be greatly blessed if more believers worshiped like you?</p><p>If you lived in David&rsquo;s time, would you have joined the celebration? Raised hands? Played an instrument, banged a tambourine?</p><p>The measure of worship isn&rsquo;t how much we move, but how deeply our hearts are moved toward God.</p><p>Or would you have pulled him aside like Michal (2 Samuel 6:20)? Standing there watching David celebrate, would you have joined him &mdash; or questioned him?</p><p>We don&rsquo;t all express joy the same way, but we should never lose the joy we&rsquo;re expressing.</p>`,
    notes: null,
  },
  {
    position: 6,
    html: imageSlide("with-all-his-might", 6, "Be filled with the Spirit — Ephesians 5:18–19"),
    outline_html: `<p><strong>The NT encourages worship that comes from a Spirit-filled heart.</strong></p><p>Ephesians 5:1 &mdash; Paul uses familiar language. 5:3&ndash;7 &mdash; don&rsquo;t live in darkness. 5:8&ndash;14 &mdash; be children of light (impact the world in this way). 5:15 &mdash; be careful how you live. 5:16 &mdash; make the most of every opportunity (seize the moment for good). 5:17 &mdash; foolish vs. understanding what the Lord&rsquo;s will is. <strong>5:18 &mdash; drunk with wine vs. being filled with the Spirit.</strong></p><p>Read Ephesians 5 in the context of the Psalms &mdash; NT Christians, when they read the Scriptures, were reading the OT (the Psalms, for example).</p><p>Paul was so steeped in the rhythms of the Old Testament that when he sought to describe a life overflowing with the Holy Spirit, the language of the Psalms naturally poured onto his parchment. When Paul talked about Spirit-filled worship, he reached for language God&rsquo;s people already knew &mdash; psalms, hymns, and spiritual songs.</p>`,
    notes: null,
  },
  {
    position: 7,
    html: imageSlide("with-all-his-might", 7, "Paul doesn’t tell believers to suppress their joy. He tells them what should fill their hearts."),
    outline_html: `<p>The problem isn&rsquo;t celebration (that was a given). The problem is a celebration that loses sight of its purpose (drunk with wine).</p><p><strong>Paul doesn&rsquo;t tell believers to suppress their joy. He tells them what should fill their hearts.</strong></p><p><strong>The question isn&rsquo;t whether we&rsquo;re going to be moved by something. The question is what&rsquo;s moving us.</strong></p><p>David celebrated with all his might. Paul calls us to worship with Spirit-filled hearts. In both, God remains the focus.</p>`,
    notes: null,
  },
  {
    position: 8,
    html: imageSlide("with-all-his-might", 8, "Has worship become something we do rather than something we experience?"),
    outline_html: `<p><strong>Closing</strong></p><p><strong>[The Heart of Worship &mdash; audio clip]</strong> Comment on &ldquo;the thing we&rsquo;ve made it.&rdquo;</p><p>Has worship become something we do rather than something we experience?</p>`,
    notes: "Play the audio clip while this is on screen.",
  },
  {
    position: 9,
    html: imageSlide("with-all-his-might", 9, "If our city worshiped with us, would our praise inspire them to celebrate God’s goodness?"),
    outline_html: `<p>People are hungry to worship with people who clearly express in their worship that their God is awesome and that they love their Savior. (Must be convincing.)</p><p><strong>If our entire community joined us for worship next Sunday, would they leave convinced that we serve an awesome God and deeply love our Savior?</strong></p><p>Sometimes we become so focused ONLY on the way we worship. Genuine worship communicates something that words alone cannot.</p><p><strong>It&rsquo;s an undeniable voice.</strong></p>`,
    notes: null,
  },
  {
    position: 10,
    html: imageSlide("with-all-his-might", 10, "Heaven knows how to celebrate what is good. Revelation 5:8–12"),
    outline_html: `<p><strong>Revelation 5:6a, 8&ndash;12</strong> &mdash; heaven celebrates the worthiness of the Lamb.</p><p>Jesus tells us heaven rejoices when a sinner comes home &mdash; <strong>Luke 15:21&ndash;25</strong>.</p><p>God celebrates what is good. Heaven rejoices when the lost come home.</p>`,
    notes: null,
  },
  {
    position: 11,
    html: imageSlide("with-all-his-might", 11, "If heaven knows how to celebrate what is good, perhaps we should rediscover the joy of celebrating it here."),
    outline_html: `<p><strong>If heaven knows how to celebrate what is good, perhaps we should rediscover the joy of celebrating it here.</strong></p>`,
    notes: "Leave up through the invitation.",
  },
];

/**
 * Hope For The Family (Lesson 4) — Joe's finished 16:9 audience slides
 * (Hope_for_the_Family_Audience_Slides.pdf), exported to
 * public/sermons/hope-for-the-family/slides/NN.jpg. The Joyce Meyer and Damon
 * West videos are played by Joe and are not hosted here; outline text comes
 * from his Oct 25 sermon notes.
 */
const hopeForTheFamilySlides: SeedSlideInput[] = [
  {
    position: 1,
    html: imageSlide("hope-for-the-family", 1, "We don’t have to have everything to give someone something that matters."),
    outline_html: "<p><strong>Opening</strong></p><p>&bull; Tios: we&rsquo;d drop in on family&hellip;unannounced.</p><p>&bull; Lucas and Mary: they just got married.</p><p>&bull; Sometimes the greatest thing a family passes down isn&rsquo;t what they own. It&rsquo;s how they treat people.</p><p>&bull; <strong>We don&rsquo;t have to have everything to give someone something that matters.</strong></p>",
    notes: null,
  },
  {
    position: 2,
    html: imageSlide("hope-for-the-family", 2, "We didn’t have great teachers — Marriage Enrichment Seminar, His Needs, Her Needs, and books by Dr. James Dobson"),
    outline_html: "<p><strong>We didn&rsquo;t have great teachers&hellip;</strong></p><p>&bull; James Dobson</p><p>&bull; Paul Faulkner, Carl Brecheen</p><p>&bull; Hadn&rsquo;t read books like &ldquo;His Needs, Her Needs&rdquo;</p><p><strong>There&rsquo;s hope for every generation:</strong> we don&rsquo;t have to start from scratch. What if we could discover what really matters and pass it on? Build our families on what lasts? Give the next generation a strong foundation?</p>",
    notes: null,
  },
  {
    position: 3,
    html: imageSlide("hope-for-the-family", 3, "1 Corinthians 3:10–11"),
    outline_html: "<p><strong>1 Corinthians 3:10&ndash;17</strong></p><p>&bull; There&rsquo;s division in the church.</p><p>&bull; Paul: you are &ldquo;infants&rdquo; not ready for solid food.</p><p>&bull; Addresses the controversy over &ldquo;Paul&rdquo; and &ldquo;Apollos.&rdquo;</p><p>&bull; Verses 10&ndash;17 are about building on the right foundation.</p><p>&bull; The principle speaks strongly to the very challenges of a family.</p>",
    notes: null,
  },
  {
    position: 4,
    html: imageSlide("hope-for-the-family", 4, "1 Corinthians 3:12–13"),
    outline_html: "<p>Gold, silver, costly stones, wood, hay or straw &mdash; the Day will bring it to light.</p>",
    notes: null,
  },
  {
    position: 5,
    html: imageSlide("hope-for-the-family", 5, "1 Corinthians 3:14–15"),
    outline_html: "<p>Lives can be built on questionable foundations: a painful foundation; a promising foundation abandoned; two very different beginnings. Both need something to change.</p>",
    notes: null,
  },
  {
    position: 6,
    html: imageSlide("hope-for-the-family", 6, "Healing doesn’t change what happened yesterday. It changes what we carry into tomorrow."),
    outline_html: "<p><strong>Joyce Meyer</strong></p><p>&bull; Not everyone grows up in a loving, supportive family. Some family experiences can leave wounds.</p><p>&bull; Sometimes the very people who should have protected us are the ones who hurt us the most.</p><p><strong>[Video: Joyce Meyer &mdash; Her Story]</strong></p><p>&bull; What gets passed down doesn&rsquo;t always have to get passed on.</p><p>&bull; We may inherit a painful beginning, but we can build a different future.</p><p>&bull; <strong>Healing doesn&rsquo;t change what happened yesterday. It changes what we carry into tomorrow.</strong></p>",
    notes: null,
  },
  {
    position: 7,
    html: imageSlide("hope-for-the-family", 7, "The past doesn’t have to be the future."),
    outline_html: "<p>&ldquo;The past doesn&rsquo;t have to be the future.&rdquo;</p><p>Some people spend their adult lives trying to heal from what happened in their childhood.</p>",
    notes: null,
  },
  {
    position: 8,
    html: imageSlide("hope-for-the-family", 8, "Sometimes we walk away from the very things that gave us a strong foundation."),
    outline_html: "<p><strong>Damon West</strong></p><p>&bull; Not everyone who grows up in a loving, supportive family makes good choices.</p><p>&bull; Sometimes we walk away from the very things that gave us a strong foundation.</p><p>&bull; Damon West had a promising future &mdash; a college quarterback, a successful career, and parents who loved and supported him. But his choices took him down a very different path.</p><p><strong>[Video: Damon West &mdash; The Coffee Bean Story]</strong></p><p>&bull; &ldquo;A good foundation doesn&rsquo;t guarantee good choices, but it gives us something worth returning to.&rdquo;</p>",
    notes: null,
  },
  {
    position: 9,
    html: imageSlide("hope-for-the-family", 9, "Sometimes holding on to what is good means returning to what we’ve forgotten."),
    outline_html: "<p>&bull; Sometimes holding on to what is good means letting go of what has hurt us.</p><p>&bull; And sometimes it means returning to what we&rsquo;ve forgotten.</p><p>&bull; Mom: &ldquo;You come back as the man we raised.&rdquo; She was confident about how she raised him.</p>",
    notes: null,
  },
  {
    position: 10,
    html: imageSlide("hope-for-the-family", 10, "Hope begins when someone reminds us of who we can still become."),
    outline_html: "<p>&bull; Hope begins when someone reminds us of who we can still become.</p><p>&bull; His parents couldn&rsquo;t undo his choices, but they could remind him of his foundation.</p><p>&bull; A good foundation doesn&rsquo;t guarantee good choices. But it gives us something worth returning to.</p><p>Some people spend their adult lives trying to recover what they walked away from.</p>",
    notes: null,
  },
  {
    position: 11,
    html: imageSlide("hope-for-the-family", 11, "Both discovered that their beginning didn’t have to determine their ending."),
    outline_html: "<p><strong>There is still hope for the family</strong></p><p>&bull; Joyce &mdash; breaking the cycle, building something new.</p><p>&bull; Damon &mdash; rediscovering what was good, returning to his foundation.</p><p>&bull; Joyce Meyer had to overcome much of what she inherited. Damon West had to rediscover much of what he inherited.</p><p>&bull; <strong>Both discovered that their beginning didn&rsquo;t have to determine their ending.</strong></p>",
    notes: null,
  },
  {
    position: 12,
    html: imageSlide("hope-for-the-family", 12, "We don’t have to hold on to everything from our past to hold on to what is good."),
    outline_html: "<p><strong>Closing</strong></p><p>&bull; 1 Thessalonians 5:21 &mdash; &ldquo;Hold on to what is good!&rdquo;</p><p>&bull; <strong>We don&rsquo;t have to hold on to everything from our past to hold on to what is good.</strong></p><p>&bull; You cannot rewrite the beginning of your family&rsquo;s story.</p><p>&bull; But (with God&rsquo;s help) you can influence what happens in the next chapter.</p><p>&bull; The foundation matters.</p><p>Tomorrow&rsquo;s families are counting on the foundation that we are building today.</p>",
    notes: null,
  },
];

/**
 * The Father Who Never Gave Up (The Family of God, Lesson 1) — Joe's 12
 * audience slides, ordered to his Nov 1 sermon notes and exported to
 * public/sermons/the-father-who-never-gave-up/slides/NN.jpg. The two Jefferson
 * Fisher clips were video slides here for a while (they couldn't play on
 * Sunday); they came off on 2026-11-11 once the sermon video included them.
 * Their outline notes stay with slides 5 and 8. Positions are assigned in order
 * by the trailing map, so the deck is 12 slides.
 */
const theFatherWhoNeverGaveUpSlides: SeedSlideInput[] = [
  {
    position: 1,
    html: imageSlide("the-father-who-never-gave-up", 1, "The Family of God: The Father Who Never Gave Up. His love never stopped reaching. Romans 8:15, November 1, 2026."),
    outline_html: "<p><strong>Opening &mdash; The Son of Thy love</strong></p><p><strong>[Video: We Praise Thee, O God]</strong></p><p>&bull; Did you hear the opening line? The reason we praise God&hellip; <strong>&ldquo;for the Son of Thy love.&rdquo;</strong></p>",
    notes: null,
  },
  {
    position: 2,
    html: imageSlide("the-father-who-never-gave-up", 2, "The Family of God, a five-part series: The Father Who Never Gave Up; A Place to Belong; Learning to Love Like Family; Thankful to Be His; The Family Business."),
    outline_html: "<p><strong>The new series</strong></p><p>Over the next five Sundays, we&rsquo;re going to look at something that runs throughout the entire Bible:</p><p><strong>God&rsquo;s desire to have a relationship with us. Not simply as our Creator, but as our Father.</strong></p>",
    notes: null,
  },
  {
    position: 3,
    html: imageSlide("the-father-who-never-gave-up", 3, "The Old Testament is a story of the distance God went to in order to show us how much He loves us."),
    outline_html: "<p><strong>God reaches out to us in the OT&hellip;</strong></p><p>How far would you go to show your love to someone, to convince someone that you love them?</p><p>&bull; <strong>The Old Testament reveals how far God was willing to go.</strong></p><p>&bull; What God was teaching: how much He loves His people, and how much they need their Creator.</p><p>&bull; Throughout the OT God was patient, merciful, gracious while He worked His plan.</p><p>&bull; The lessons are timeless &mdash; not just for the house of Israel, but for humanity.</p>",
    notes: null,
  },
  {
    position: 4,
    html: imageSlide("the-father-who-never-gave-up", 4, "God doesn’t simply want to rescue us. He wants us home."),
    outline_html: "<p><strong>The first responder</strong></p><p>&bull; A firefighter saves a child in a burning home.</p><p>&bull; But what if the child inside that burning house were his own son or daughter?</p><p>&bull; <strong>God doesn&rsquo;t simply want to rescue us. He wants us home.</strong></p>",
    notes: null,
  },
  {
    position: 5,
    html: imageSlide("the-father-who-never-gave-up", 5, "Meet Jefferson Fisher: trial attorney from Texas, helps people have better, more thoughtful conversations, author of The Next Conversation."),
    outline_html: "<p><strong>Are we hearing God?</strong></p><p>&bull; Introduce Jefferson. His book, <em>The Next Conversation</em>.</p><p><strong>[Video: Jefferson Fisher 001 &mdash; &ldquo;Is what I say what people hear?&rdquo;]</strong></p><p>Questions following the videoclip:</p><p>&bull; What is God trying to communicate to us?</p><p>&bull; What are you hearing?</p><p>&bull; How do you hear God?</p>",
    notes: null,
  },
  {
    position: 6,
    html: imageSlide("the-father-who-never-gave-up", 6, "What do you see when you see God creating man?"),
    outline_html: "<p>Do we finally get what God has been trying to communicate to us (since Adam and Eve)?</p><p>&bull; What do you see when you see God creating man?</p><p>&bull; When He walks in the garden?</p><p>&bull; God&rsquo;s desire was not merely to have people worship Him <strong>(it&rsquo;s about family).</strong></p><p><strong>Many understandings of God</strong></p><p>&bull; <strong>Judaism</strong> recognizes God as Father but does not accept Jesus as His divine Son.</p><p>&bull; <strong>Islam</strong> emphasizes submission to one God but rejects the idea that God has a Son.</p><p>&bull; <strong>Hinduism and Buddhism</strong> have very different understandings of ultimate reality and spiritual liberation.</p><p><strong>At the heart of Christianity: God loves us so deeply that He gave His Son &mdash; not simply to save us, but to bring us into His family.</strong></p><p>&bull; The temple and the Ark were not God&rsquo;s ultimate vision of His presence.</p><p>&bull; Paul: the new covenant is God living in us. The distance barrier has been removed.</p>",
    notes: null,
  },
  {
    position: 7,
    html: imageSlide("the-father-who-never-gave-up", 7, "The Power of the Christian Story: God’s Motivation, John 3:16; God’s Demonstration, Romans 5:8; God’s Invitation, Romans 8:15."),
    outline_html: "<p><strong>The New Testament&rsquo;s Father&ndash;Child Story</strong></p><p>God wasn&rsquo;t simply trying to change Israel&rsquo;s behavior. He was working toward a relationship fulfilled through Jesus Christ.</p><p>&bull; John 3:16 &mdash; God&rsquo;s <strong>motivation</strong></p><p>&bull; Romans 5:8 &mdash; God&rsquo;s <strong>demonstration</strong></p><p>&bull; Romans 8:15 &mdash; God&rsquo;s <strong>invitation</strong></p><p><strong>&ldquo;God didn&rsquo;t simply create a world He could rule. He created people He could love.&rdquo;</strong></p>",
    notes: null,
  },
  {
    position: 8,
    html: imageSlide("the-father-who-never-gave-up", 8, "The greatest gift God offers us isn’t simply a place in heaven. It’s a place in His family."),
    outline_html: "<p><strong>&ldquo;The greatest gift God offers us isn&rsquo;t simply a place in heaven. It&rsquo;s a place in His family.&rdquo;</strong></p><p><strong>Keeping the door open (God&rsquo;s persistence)</strong></p><p>What would it take for us to truly believe that a relationship with God as His son/daughter is better than anything out there?</p><p>&bull; Can we be convinced?</p><p>&bull; Why is this so hard to believe and fully understand?</p><p><strong>Reality check:</strong> Many of our deeply held beliefs are rooted in our core.</p><p><strong>[Video: Jefferson Fisher 002]</strong></p><p>&bull; Our beliefs have deep roots &mdash; turning someone around can take a long time.</p><p>&bull; When you <strong>can&rsquo;t be a bridge, be a lighthouse.</strong></p>",
    notes: null,
  },
  {
    position: 9,
    html: imageSlide("the-father-who-never-gave-up", 9, "The lighthouse helps us find our way, but the bridge allows us to come home."),
    outline_html: "<p>&bull; God wants us to cross the bridge, move closer to Him. God wants to close the gap between us and Him.</p><p>&bull; A lighthouse doesn&rsquo;t force anyone to come home. It simply keeps shining so they can find their way back.</p><p>&bull; <strong>The lighthouse helps us find our way, but the bridge allows us to come home.</strong></p>",
    notes: null,
  },
  {
    position: 10,
    html: imageSlide("the-father-who-never-gave-up", 10, "Luke 15, The Prodigal Son: Love doesn’t always prevent someone from walking away. Sometimes we have to remember the goodness of the Father before we’re willing to return to Him. The father didn’t make the inheritance the issue; the relationship mattered more."),
    outline_html: "<p><strong>The father never gave up &mdash; Luke 15</strong></p><p>&bull; The son took his inheritance &mdash; the father gave him space.</p><p>&bull; Love doesn&rsquo;t always prevent someone from walking away.</p><p>&bull; The son realized what he had done &mdash; and decided to go home.</p><p>&bull; Sometimes we have to remember the goodness of the Father before we&rsquo;re willing to return to Him.</p><p>&bull; The father didn&rsquo;t make the inheritance the issue &mdash; the relationship mattered more.</p><p><strong>The son came home looking for a place to work. The father welcomed him back as a son.</strong></p><p><strong>The God who spent generations preparing the way for His Son is the same God who invites us to become His sons and daughters.</strong> Romans 8:15</p>",
    notes: null,
  },
  {
    position: 11,
    html: imageSlide("the-father-who-never-gave-up", 11, "The Bible is the story of a Father restoring His family: Genesis 1–2, God creates humanity for fellowship with Him; Genesis 3, sin breaks that fellowship; the Old Testament, God prepares the way for restoration; the New Testament, through Jesus, God welcomes us into His family."),
    outline_html: "<p><strong>Closing &mdash; the Bible&rsquo;s larger story</strong></p><p>&bull; Genesis 1&ndash;2: God creates humanity for fellowship with Him.</p><p>&bull; Genesis 3: Sin breaks that fellowship.</p><p>&bull; The Old Testament: God prepares the way for restoration.</p><p>&bull; The New Testament: Through Jesus, God welcomes us into His family.</p><p>The New Testament brings something into much sharper focus: our adoption as God&rsquo;s children.</p><p>&bull; Romans 8:15&ndash;16 &mdash; We can <strong>CRY</strong> out, &ldquo;Abba, Father.&rdquo;</p><p>&bull; That&rsquo;s a relationship characterized by love, belonging, and intimacy rather than fear.</p><p>&bull; We don&rsquo;t simply recognize God as our Creator. We come to know Him as our Father.</p>",
    notes: null,
  },
  {
    position: 12,
    html: imageSlide("the-father-who-never-gave-up", 12, "God didn’t send Jesus simply to save us from something. He sent Jesus to bring us back to Someone."),
    outline_html: "<p><strong>God doesn&rsquo;t simply want our obedience. He wants our hearts.</strong></p><p><strong>God didn&rsquo;t send Jesus simply to save us from something. He sent Jesus to bring us back to Someone.</strong></p>",
    notes: null,
  },
].map((s, i) => ({ ...s, position: i + 1 }));

/**
 * Make Room for a New Life (The New Thing, Lesson 1) — Joe's finished deck
 * (NewLife_Sermon_Deck_COMPLETE_fnl.pptx, the 31-slide version saved Sept 12;
 * its 9/11 remembrance slide is left out),
 * exported to public/sermons/make-room-for-a-new-life/slides/NN.jpg.
 */
const makeRoomForANewLifeSlides: SeedSlideInput[] = [
  {
    position: 1,
    html: imageSlide("make-room-for-a-new-life", 1, "The New Thing Series — “See, I am doing a new thing!” Isaiah 43:19"),
    outline_html: "<p>The New Thing Series — “See, I am doing a new thing!” Isaiah 43:19</p>",
    notes: null,
  },
  {
    position: 2,
    html: imageSlide("make-room-for-a-new-life", 2, "Make Room for a New Life — Something has to die for something new to live."),
    outline_html: "<p>Make Room for a New Life — Something has to die for something new to live.</p>",
    notes: null,
  },
  {
    position: 3,
    html: imageSlide("make-room-for-a-new-life", 3, "Isaiah 43:16–19"),
    outline_html: "<p>Isaiah 43:16–19</p>",
    notes: null,
  },
  {
    position: 4,
    html: imageSlide("make-room-for-a-new-life", 4, "We can have faith in what God did then and still have no expectation for what God can do now."),
    outline_html: "<p>We can have faith in what God did then and still have no expectation for what God can do now.</p>",
    notes: null,
  },
  {
    position: 5,
    html: imageSlide("make-room-for-a-new-life", 5, "The danger is not that we forget what God has done. The danger is that we start believing God’s greatest works are all behind us."),
    outline_html: "<p>The danger is not that we forget what God has done. The danger is that we start believing God’s greatest works are all behind us.</p>",
    notes: null,
  },
  {
    position: 6,
    html: imageSlide("make-room-for-a-new-life", 6, "God made a way through the water before. Now He’s going to make a way through the wilderness."),
    outline_html: "<p>God made a way through the water before. Now He’s going to make a way through the wilderness.</p>",
    notes: null,
  },
  {
    position: 7,
    html: imageSlide("make-room-for-a-new-life", 7, "Same God. Same faithfulness. Different way."),
    outline_html: "<p>Same God. Same faithfulness. Different way.</p>",
    notes: null,
  },
  {
    position: 8,
    html: imageSlide("make-room-for-a-new-life", 8, "Don’t become so attached to what God did yesterday that you fail to recognize what God is doing now."),
    outline_html: "<p>Don’t become so attached to what God did yesterday that you fail to recognize what God is doing now.</p>",
    notes: null,
  },
  {
    position: 9,
    html: imageSlide("make-room-for-a-new-life", 9, "God’s people can know everything about what God has done and still struggle to recognize what God is doing."),
    outline_html: "<p>God’s people can know everything about what God has done and still struggle to recognize what God is doing.</p>",
    notes: null,
  },
  {
    position: 10,
    html: imageSlide("make-room-for-a-new-life", 10, "Yesterday’s testimony was never meant to become today’s limitation."),
    outline_html: "<p>Yesterday’s testimony was never meant to become today’s limitation.</p>",
    notes: null,
  },
  {
    position: 11,
    html: imageSlide("make-room-for-a-new-life", 11, "“Now it springs up; do you not perceive it?” — Isaiah 43:19"),
    outline_html: "<p>“Now it springs up; do you not perceive it?” — Isaiah 43:19</p>",
    notes: null,
  },
  {
    position: 12,
    html: imageSlide("make-room-for-a-new-life", 12, "The new thing may already be beginning while we are still looking backward."),
    outline_html: "<p>The new thing may already be beginning while we are still looking backward.</p>",
    notes: null,
  },
  {
    position: 13,
    html: imageSlide("make-room-for-a-new-life", 13, "We can kill a possibility before we have even allowed ourselves to see it."),
    outline_html: "<p>We can kill a possibility before we have even allowed ourselves to see it.</p>",
    notes: null,
  },
  {
    position: 14,
    html: imageSlide("make-room-for-a-new-life", 14, "You will never begin what you refuse even to imagine."),
    outline_html: "<p>You will never begin what you refuse even to imagine.</p>",
    notes: null,
  },
  {
    position: 15,
    html: imageSlide("make-room-for-a-new-life", 15, "Old does not necessarily mean bad."),
    outline_html: "<p>Old does not necessarily mean bad.</p>",
    notes: null,
  },
  {
    position: 16,
    html: imageSlide("make-room-for-a-new-life", 16, "Making room for something new does not mean declaring that the old thing was wrong. It may simply mean it is time for a new season."),
    outline_html: "<p>Making room for something new does not mean declaring that the old thing was wrong. It may simply mean it is time for a new season.</p>",
    notes: null,
  },
  {
    position: 17,
    html: imageSlide("make-room-for-a-new-life", 17, "We can hold something so tightly that we have no open hand with which to receive anything new."),
    outline_html: "<p>We can hold something so tightly that we have no open hand with which to receive anything new.</p>",
    notes: null,
  },
  {
    position: 18,
    html: imageSlide("make-room-for-a-new-life", 18, "Death → Burial → Resurrection → Newness of life — Romans 6:3–4"),
    outline_html: "<p>Death → Burial → Resurrection → Newness of life — Romans 6:3–4</p>",
    notes: null,
  },
  {
    position: 19,
    html: imageSlide("make-room-for-a-new-life", 19, "We want resurrection without a burial."),
    outline_html: "<p>We want resurrection without a burial.</p>",
    notes: null,
  },
  {
    position: 20,
    html: imageSlide("make-room-for-a-new-life", 20, "We want God to give us something new without asking us to release anything old."),
    outline_html: "<p>We want God to give us something new without asking us to release anything old.</p>",
    notes: null,
  },
  {
    position: 21,
    html: imageSlide("make-room-for-a-new-life", 21, "This is the tension of making room for new life."),
    outline_html: "<p>This is the tension of making room for new life.</p>",
    notes: null,
  },
  {
    position: 22,
    html: imageSlide("make-room-for-a-new-life", 22, "The question is not simply: “What do I need to stop doing?”"),
    outline_html: "<p>The question is not simply: “What do I need to stop doing?”</p>",
    notes: null,
  },
  {
    position: 23,
    html: imageSlide("make-room-for-a-new-life", 23, "The real question is: “What might God be trying to bring to life in me?”"),
    outline_html: "<p>The real question is: “What might God be trying to bring to life in me?”</p>",
    notes: null,
  },
  {
    position: 24,
    html: imageSlide("make-room-for-a-new-life", 24, "Nicodemus — history, scripture, tradition, knowledge, identity, position. And Jesus tells him: “You must be born again.” — John 3:1–8"),
    outline_html: "<p>Nicodemus — history, scripture, tradition, knowledge, identity, position. And Jesus tells him: “You must be born again.” — John 3:1–8</p>",
    notes: null,
  },
  {
    position: 25,
    html: imageSlide("make-room-for-a-new-life", 25, "Jesus does not offer Nicodemus an improvement. Jesus does not merely give him new information."),
    outline_html: "<p>Jesus does not offer Nicodemus an improvement. Jesus does not merely give him new information.</p>",
    notes: null,
  },
  {
    position: 26,
    html: imageSlide("make-room-for-a-new-life", 26, "Nicodemus, you cannot enter this “new thing” as the same old man. You must be born again."),
    outline_html: "<p>Nicodemus, you cannot enter this “new thing” as the same old man. You must be born again.</p>",
    notes: null,
  },
  {
    position: 27,
    html: imageSlide("make-room-for-a-new-life", 27, "Rebirth is not the completion of the journey. Rebirth is the beginning of the journey."),
    outline_html: "<p>Rebirth is not the completion of the journey. Rebirth is the beginning of the journey.</p>",
    notes: null,
  },
  {
    position: 28,
    html: imageSlide("make-room-for-a-new-life", 28, "God is not only interested in doing something new around us. He wants to begin something new in us."),
    outline_html: "<p>God is not only interested in doing something new around us. He wants to begin something new in us.</p>",
    notes: null,
  },
  {
    position: 29,
    html: imageSlide("make-room-for-a-new-life", 29, "Rebirth is the courage to begin again."),
    outline_html: "<p>Rebirth is the courage to begin again.</p>",
    notes: null,
  },
  {
    position: 30,
    html: imageSlide("make-room-for-a-new-life", 30, "What might God be trying to bring to life in me, and what am I going to have to let go of to make room for the new thing?"),
    outline_html: "<p>What might God be trying to bring to life in me, and what am I going to have to let go of to make room for the new thing?</p>",
    notes: null,
  },
];

type SeedDeckWithNotes = Deck & { slidesWithNotes: SlideWithNotes[] };

const aPlaceToBelongSlides: SeedSlideInput[] = [
  {
    position: 1,
    html: imageSlide("a-place-to-belong", 1, "The Family of God: A Place to Belong. More than a place to fit in. Ephesians 2:19, November 8, 2026."),
    outline_html: "<p><strong>A Place to Belong — The Family of God, Lesson 2</strong></p><p>Central thought: <strong>Sometimes we can be exactly where we belong and still feel like we don’t belong.</strong></p>",
    notes: null,
  },
  {
    position: 2,
    html: imageSlide("a-place-to-belong", 2, "Romans 8:15 (NIV): The Spirit you received does not make you slaves, so that you live in fear again; rather, the Spirit you received brought about your adoption to sonship. And by him we cry, “Abba, Father.”"),
    outline_html: "<p><strong>Series scripture — Romans 8:15</strong></p>",
    notes: null,
  },
  {
    position: 3,
    html: imageSlide("a-place-to-belong", 3, "Ephesians 2:19 (NIV): Consequently, you are no longer foreigners and strangers, but fellow citizens with God’s people and also members of his household."),
    outline_html: "<p><strong>1. The Question We All Ask: Do I Belong Here?</strong></p><p>There are questions that many people quietly carry through life:</p><p>&bull; Am I accepted? Am I good enough?</p><p>&bull; Do these people understand me?</p><p>&bull; Do I fit in even though I look, speak, dress, or live differently?</p><p>&bull; Is there really a place for someone like me?</p><p>We all want to be accepted, understood, and valued. We want to know that we matter and that there is somewhere we truly belong.</p><p>Notice how far Paul says we have traveled. We were foreigners. We were strangers. Now we are fellow citizens. And then he goes one step further: members of his household. Paul could have stopped at citizens. He didn’t. <strong>A citizen has rights. A member of the household has a seat at the table.</strong></p><p>God’s family is made up of people with different backgrounds, personalities, experiences, abilities, and struggles. We don’t all look alike, think alike, or even speak the same language.</p><p>But what makes us family isn’t everything we have in common with one another. <strong>It’s the Father we have in common.</strong></p><p>And here is the question this lesson is really asking: <strong>Are we seeing the Father’s house through the Father’s eyes, or through our own?</strong></p>",
    notes: null,
  },
  {
    position: 4,
    html: imageSlide("a-place-to-belong", 4, "Belonging isn’t about how much we have in common. It’s about the Father we have in common."),
    outline_html: "<p><strong>Belonging isn’t about how much we have in common. It’s about the Father we have in common.</strong></p>",
    notes: null,
  },
  {
    position: 5,
    html: imageSlide("a-place-to-belong", 5, "He was in the right place, but he was looking at it through the wrong eyes."),
    outline_html: "<p><strong>2. When We Lose Sight of Home — Luke 15:12–13</strong></p><p>The younger one said to his father, ‘Father, give me my share of the estate.’ So he divided his property between them. Not long after that, the younger son got together all he had, set off for a distant country and there squandered his wealth in wild living.</p><p>The younger son had a home, a father who loved him, and a place where he belonged. Yet somewhere along the way, he began to believe that life would be better somewhere else.</p><p>Don’t miss what he asked for. In that world, a son received his inheritance when his father died. To ask for it while the father was still living was to say, “I wish you were already gone.” <strong>Before this son ever left home, he had already left his father in his heart.</strong></p><p>Perhaps the responsibilities, expectations, and discipline of home had lost their appeal. Freedom looked more attractive than responsibility. The distant country seemed to offer something his father’s house could not.</p><p><strong>He was in the right place, but he was looking at it through the wrong eyes.</strong></p>",
    notes: null,
  },
  {
    position: 6,
    html: imageSlide("a-place-to-belong", 6, "Genesis 3:5 (NIV): “For God knows that when you eat from it your eyes will be opened, and you will be like God, knowing good and evil.”"),
    outline_html: "<p>This is not unlike what happened in the Garden of Eden. The serpent convinced Adam and Eve to question what God had already provided.</p><p>The serpent didn’t say, “God is evil.” He said, “God is holding something back from you. There is something better, and it is just beyond what you have been given.” <strong>That is the same voice the younger son heard. It is the same voice we hear.</strong></p><p>Sometimes the greatest danger isn’t simply making a wrong decision. <strong>It’s failing to recognize the voices influencing our decisions.</strong></p><p>When we begin questioning kingdom values, other values become more attractive. And when we abandon what is good, we often embrace things that eventually become destructive.</p>",
    notes: null,
  },
  {
    position: 7,
    html: imageSlide("a-place-to-belong", 7, "When we abandon kingdom values, we become vulnerable to destructive values."),
    outline_html: "<p>&bull; We can be in the right place and still see it through the wrong eyes.</p><p>&bull; <strong>When we abandon kingdom values, we become vulnerable to destructive values.</strong></p><p>&bull; The serpent doesn’t always tell us to do something evil. Sometimes he simply convinces us that something better is waiting somewhere else.</p>",
    notes: null,
  },
  {
    position: 8,
    html: imageSlide("a-place-to-belong", 8, "The younger son eventually realized that the place he had abandoned was the very place he needed. Luke 15:20."),
    outline_html: "<p><strong>3. The Father Never Stopped Making Room — Luke 15:20</strong></p><p>But while he was still a long way off, his father saw him and was filled with compassion for him; he ran to his son, threw his arms around him and kissed him.</p><p><strong>The younger son eventually realized that the place he had abandoned was the very place he needed.</strong></p><p>But something had changed. He no longer saw himself as worthy of being a son. He was prepared to return as a servant.</p>",
    notes: null,
  },
  {
    position: 9,
    html: imageSlide("a-place-to-belong", 9, "All the way home, he rehearsed the speech. He had already decided who he was. Not a son anymore. Just a hired hand. Luke 15:18–19."),
    outline_html: "<p><strong>Luke 15:18–19</strong></p><p>I will set out and go back to my father and say to him: Father, I have sinned against heaven and against you. I am no longer worthy to be called your son; make me like one of your hired servants.</p><p><strong>He rehearsed that speech all the way home. He had decided what he was. Not a son anymore. A hired hand.</strong></p><p>The father saw things differently.</p><p>Notice the first words of verse 20: “while he was still a long way off, his father saw him.” <strong>You can only see someone a long way off if you are looking.</strong> The father had been watching that road.</p>",
    notes: null,
  },
  {
    position: 10,
    html: imageSlide("a-place-to-belong", 10, "Luke 15:21–22 (NIV): The son said to him, ‘Father, I have sinned against heaven and against you. I am no longer worthy to be called your son.’ But the father said to his servants, ‘Quick! Bring the best robe and put it on him. Put a ring on his finger and sandals on his feet.’"),
    outline_html: "<p>The son never finished his speech. He got as far as “I am no longer worthy to be called your son,” and the father interrupted him. The line about being a hired servant never made it out of his mouth. <strong>The father would not let his son ask to be a slave.</strong></p><p>And look at what the father called for. The best robe. A ring for his finger. Sandals for his feet. Servants went barefoot. Sons wore sandals. Servants did not wear the family ring. Every item the father sent for was the answer to the question the son had been asking himself the whole way home: <strong>You are not a servant here. You are my son.</strong></p>",
    notes: null,
  },
  {
    position: 11,
    html: imageSlide("a-place-to-belong", 11, "The son came home questioning his worth. The father welcomed him without questioning his place."),
    outline_html: "<p><strong>The son came home carrying shame, failure, and regret. But the father welcomed him with compassion, affection, and love.</strong></p><p>Families aren’t perfect. Brothers and sisters disagree. Personalities clash. People misunderstand one another. Sometimes we hurt each other, even when we don’t intend to.</p><p>We bring our own struggles into the family: our attitudes, habits, insecurities, stubbornness, weaknesses, and disappointments.</p><p>But our Heavenly Father knows all of these things. He knows our battles, our failures, and the things that make us feel inadequate.</p><p><strong>And none of those things diminish His love for us.</strong></p><p>&bull; Our family may be imperfect, but our Father is not.</p><p>&bull; <strong>The son came home questioning his worth. The father welcomed him without questioning his place.</strong></p><p>&bull; Your struggles don’t surprise your Father.</p>",
    notes: null,
  },
  {
    position: 12,
    html: imageSlide("a-place-to-belong", 12, "Luke 15:31 (NIV): ‘My son,’ the father said, ‘you are always with me, and everything I have is yours.’"),
    outline_html: "<p><strong>4. Learning to See Home Through the Father’s Eyes — Luke 15:31</strong></p><p>There were two sons in this story, and both struggled to understand their place in the family.</p><p>The younger son left home because he believed something better was waiting somewhere else.</p><p>The older son stayed home, but he became resentful. He felt overlooked, unappreciated, and perhaps even less loved.</p>",
    notes: null,
  },
  {
    position: 13,
    html: imageSlide("a-place-to-belong", 13, "Luke 15:28–29 (NIV): The older brother became angry and refused to go in. So his father went out and pleaded with him. But he answered his father, ‘Look! All these years I’ve been slaving for you and never disobeyed your orders. Yet you never gave me even a young goat so I could celebrate with my friends.’"),
    outline_html: "<p>Listen to how the older son describes his life in his father’s house: “All these years I’ve been slaving for you.” He never left. He never squandered anything. He did everything right. <strong>And he still thought of himself as a slave.</strong></p><p>So here is what both sons had in common. The younger son came home planning to ask to be a servant. The older son had been living at home as though he already was one. <strong>Neither of them knew how to be a son.</strong></p><p>And notice what the father did. He ran to the one who was far away. He went out to the one who was standing just outside the door. <strong>The father went out to both of them.</strong></p><p>One son was far away and didn’t feel worthy of coming home. The other was already home and didn’t appreciate what he had. Both needed to see their relationship with the father differently.</p><p>And sometimes we’re not so different.</p><p>If we are honest, most of us in this room are the older brother. We never ran off to a distant country. We have been here for years. We have served, we have given, we have shown up. And it is still possible to stand outside the door with our arms folded, feeling overlooked, unappreciated, and perhaps even less loved. <strong>The older brother did everything right, and he still missed the party.</strong></p><p><strong>Belonging is not earned by years of faithful service any more than it is lost by years of failure. It is not about seniority. It is about the Father.</strong></p><p>We can be surrounded by people who love us and still feel alone. We can be part of a church family and still wonder whether we belong. We can become so focused on our differences, disappointments, and disagreements that we lose sight of what makes us family.</p><p>The father never stopped loving either son. Both had a place in his heart.</p>",
    notes: null,
  },
  {
    position: 14,
    html: imageSlide("a-place-to-belong", 14, "You can live in the Father’s house and still misunderstand the Father’s heart."),
    outline_html: "<p><strong>You can live in the Father’s house and still misunderstand the Father’s heart.</strong></p>",
    notes: null,
  },
  {
    position: 15,
    html: imageSlide("a-place-to-belong", 15, "Romans 8:15 (NIV): The Spirit you received does not make you slaves, so that you live in fear again; rather, the Spirit you received brought about your adoption to sonship. And by him we cry, “Abba, Father.”"),
    outline_html: "<p><strong>5. There’s a Place for You — Romans 8:15</strong></p><p>This is the story of the two sons in a single verse. One son was coming home to be a slave. The other son was living at home as a slave. <strong>And the Father refused to have either one of them that way.</strong> The Spirit you received does not make you slaves. It brought about your adoption to sonship.</p>",
    notes: null,
  },
  {
    position: 16,
    html: imageSlide("a-place-to-belong", 16, "A servant asks, “Am I good enough? Have I done enough? Will I be sent away?”"),
    outline_html: "<p>There is a difference between a servant and a son.</p><p><strong>A servant asks, “Am I good enough? Have I done enough? Will I be sent away?”</strong></p>",
    notes: null,
  },
  {
    position: 17,
    html: imageSlide("a-place-to-belong", 17, "A son asks, “What does my Father want?” A son knows his place was never up for discussion."),
    outline_html: "<p><strong>A son asks, “What does my Father want?”</strong></p><p>A servant lives in fear of losing his place. A son knows his place was never up for discussion.</p><p>And a hired hand would never call the master “Abba.” That is a child’s word. <strong>That is the word of someone who knows exactly whose house he is in.</strong></p>",
    notes: null,
  },
  {
    position: 18,
    html: imageSlide("a-place-to-belong", 18, "Our belonging is rooted in our relationship with the Father."),
    outline_html: "<p>God never intended for us to live as strangers, outsiders, or people who constantly question whether we’re good enough.</p><p>Through Jesus Christ, He invites us into His family.</p><p>We don’t have to earn our place through wealth, appearance, talent, popularity, or social standing.</p><p><strong>Our belonging is rooted in our relationship with the Father.</strong></p><p>And when we begin seeing ourselves through His eyes, something changes. We no longer have to measure our worth by our failures, our insecurities, or what other people think about us.</p><p>We can begin to see the church not simply as a place we attend, but as a family where we belong—and where we learn to make room for one another. <strong>That is what this church is meant to be: a place to belong.</strong></p><p>&bull; You don’t have to become somebody else to be welcomed into God’s family. You come to Jesus, and He begins making you into the person you were created to be.</p>",
    notes: null,
  },
  {
    position: 19,
    html: imageSlide("a-place-to-belong", 19, "Belonging begins when we stop measuring our place by our feelings and start seeing ourselves through the Father’s eyes."),
    outline_html: "<p><strong>Belonging begins when we stop measuring our place by our feelings and start seeing ourselves through the Father’s eyes.</strong></p>",
    notes: null,
  },
  {
    position: 20,
    html: imageSlide("a-place-to-belong", 20, "Luke 15:32 (NIV): ‘But we had to celebrate and be glad, because this brother of yours was dead and is alive again; he was lost and is found.’"),
    outline_html: "<p><strong>Closing Thought</strong></p><p>The younger son needed to come home.</p><p>The older son needed to recognize what he already had.</p><p>And both needed to understand the heart of their father.</p><p>That is the last line of the story. Jesus never tells us what the older brother did. We don’t know whether he went in to the celebration or stayed outside in the dark. The story ends with the father’s invitation still open and the older son standing at the door.</p><p>Jesus left it that way on purpose. <strong>The next line of the story belongs to the one listening.</strong></p>",
    notes: null,
  },
  {
    position: 21,
    html: imageSlide("a-place-to-belong", 21, "Sometimes finding our place is more about learning to see ourselves through a Father’s eyes."),
    outline_html: "<p>Sometimes finding our place isn’t about finding somewhere new. <strong>It’s about learning to see the Father’s house through the Father’s eyes.</strong></p><p><strong>The Father has already come out to meet you. The door is open. There is a place for you.</strong></p>",
    notes: null,
  },
];

// Lesson 3 deck — Joe's 23 slides (Nov 15) after the title slide, in the order of his
// sermon notes. Each slide's presenter outline is that stretch of the notes.
const learningToLoveLikeFamilySlides: SeedSlideInput[] = [
  {
    position: 1,
    html: imageSlide("learning-to-love-like-family", 1, "The Family of God: Learning to Love Like Family. Living together as His children. 1 John 4:7–12, November 15, 2026."),
    outline_html: "<p><strong>Learning to Love Like Family — The Family of God, Lesson 3</strong></p><p>We spent last Sunday talking about whether we belong. Now we’re discovering that <strong>belonging carries a responsibility.</strong></p>",
    notes: null,
  },
  {
    position: 2,
    html: imageSlide("learning-to-love-like-family", 2, "Romans 8:15: The Spirit you received does not make you slaves, so that you live in fear again; rather, the Spirit you received brought about your adoption to sonship. And by him we cry, “Abba, Father.”"),
    outline_html: "<p><strong>Series scripture — Romans 8:15</strong></p><p>&bull; Positive comments about being family</p><p><strong>Struggles of being family</strong></p><p>&bull; We don’t choose our family, but <strong>we choose how we love them.</strong></p><p>&bull; <strong>Biological family:</strong> We don’t choose our parents, siblings, or relatives. And sometimes, if we’re being truthful, there are family members we might not have chosen!</p><p>&bull; <strong>Church family:</strong> God brings together people with different backgrounds, personalities, opinions, experiences, and even different ideas about how things ought to be done.</p><p>&bull; <strong>Romans 12:4–5</strong> — Though we are many, we form <strong>one body,</strong> and each member <strong>belongs to all the others.</strong></p><p><strong>We don’t become family because we’re all alike. We become family because we belong to the same Father.</strong></p>",
    notes: null,
  },
  {
    position: 3,
    html: imageSlide("learning-to-love-like-family", 3, "1 John 4:7–8: Dear friends, let us love one another, for love comes from God. Everyone who loves has been born of God and knows God. Whoever does not love does not know God, because God is love."),
    outline_html: "<p><strong>1 John 4:7–12</strong></p><p>Dear friends, <strong>let us love one another,</strong> for love comes from God. Everyone who loves has been born of God and knows God. Whoever does not love does not know God, because <strong>God is love.</strong></p>",
    notes: null,
  },
  {
    position: 4,
    html: imageSlide("learning-to-love-like-family", 4, "1 John 4:9–10: This is how God showed his love among us: He sent his one and only Son into the world that we might live through him. This is love: not that we loved God, but that he loved us and sent his Son as an atoning sacrifice for our sins."),
    outline_html: "<p>This is how God showed his love among us: He sent his one and only Son into the world that we might live through him. This is love: not that we loved God, but that <strong>he loved us</strong> and sent his Son as an atoning sacrifice for our sins.</p>",
    notes: null,
  },
  {
    position: 5,
    html: imageSlide("learning-to-love-like-family", 5, "1 John 4:11–12: Dear friends, since God so loved us, we also ought to love one another. No one has ever seen God; but if we love one another, God lives in us and his love is made complete in us."),
    outline_html: "<p>Dear friends, since God so loved us, <strong>we also ought to love one another.</strong> No one has ever seen God; but if we love one another, God lives in us and his love is made complete in us.</p><p>&bull; However, John begins in <strong>verse 1</strong> by exposing a problem (<strong>voices</strong>).</p><p>&bull; Influence can persuade us to dislike something that at one time we held dear (<strong>we can be swayed</strong>).</p>",
    notes: null,
  },
  {
    position: 6,
    html: imageSlide("learning-to-love-like-family", 6, "Matthew 16:13–14: When Jesus came to the region of Caesarea Philippi, he asked his disciples, “Who do people say the Son of Man is?” They replied, “Some say John the Baptist; others say Elijah; and still others, Jeremiah or one of the prophets.”"),
    outline_html: "<p><strong>1. Whose voice is shaping your life?</strong></p><p>&bull; <strong>1 John 4:1–6</strong></p><p>&bull; The struggle to <strong>hear God’s voice</strong></p><p>&bull; Two competing voices — <strong>truth</strong> and <strong>falsehood.</strong></p><p>&bull; The world listens to its own. <strong>Whose voice are we listening to?</strong></p><p>&bull; Jesus asks, “Who do <strong>YOU</strong> say I am?”</p><p><strong>Peter’s proclamation — Matthew 16:13–17</strong></p>",
    notes: null,
  },
  {
    position: 7,
    html: imageSlide("learning-to-love-like-family", 7, "Matthew 16:15–16: “But what about you?” he asked. “Who do you say I am?” Simon Peter answered, “You are the Messiah, the Son of the living God.”"),
    outline_html: "<p>“But what about you?” he asked. <strong>“Who do you say I am?”</strong> Simon Peter answered, <strong>“You are the Messiah, the Son of the living God.”</strong></p>",
    notes: null,
  },
  {
    position: 8,
    html: imageSlide("learning-to-love-like-family", 8, "Matthew 16:17: Jesus replied, “Blessed are you, Simon son of Jonah, for this was not revealed to you by flesh and blood, but by my Father in heaven.”"),
    outline_html: "<p>Jesus replied, “Blessed are you, Simon son of Jonah, for this was not revealed to you by flesh and blood, but <strong>by my Father in heaven.</strong>”</p>",
    notes: null,
  },
  {
    position: 9,
    html: imageSlide("learning-to-love-like-family", 9, "We may come from different backgrounds, but we belong to the same Father, confess the same Savior, and are called to listen to the same Spirit."),
    outline_html: "<p><strong>We may come from different backgrounds, but we belong to the same Father, confess the same Savior, and are called to listen to the same Spirit.</strong></p>",
    notes: null,
  },
  {
    position: 10,
    html: imageSlide("learning-to-love-like-family", 10, "Ephesians 5:1–2: Follow God’s example, therefore, as dearly loved children and walk in the way of love, just as Christ loved us and gave himself up for us as a fragrant offering and sacrifice to God."),
    outline_html: "<p><strong>2. Something isn’t lining up (love vs life)</strong></p><p>&bull; <strong>1 John 4:7–8</strong></p><p>&bull; There isn’t a <strong>family resemblance.</strong></p><p>&bull; We often say that children <strong>resemble their parents.</strong></p><p>&bull; Sometimes it’s physical appearance. Sometimes it’s the way they speak, laugh, walk, or respond to situations.</p><p>&bull; <strong>People notice</strong> the resemblance.</p><p><strong>Ephesians 5:1–2</strong> — Follow God’s example as dearly loved children and walk in the way of love, just as Christ loved us.</p><p>&bull; As His children, we begin learning to <strong>resemble Him.</strong></p>",
    notes: null,
  },
  {
    position: 11,
    html: imageSlide("learning-to-love-like-family", 11, "John 13:34–35: “A new command I give you: Love one another. As I have loved you, so you must love one another. By this everyone will know that you are my disciples, if you love one another.”"),
    outline_html: "<p><strong>John 13:34–35</strong> — Jesus says that people will recognize His disciples by their love for one another.</p><p>“A new command I give you: <strong>Love one another.</strong> As I have loved you, so you must love one another. By this everyone will know that you are my disciples, <strong>if you love one another.</strong>”</p>",
    notes: null,
  },
  {
    position: 12,
    html: imageSlide("learning-to-love-like-family", 12, "The greatest family resemblance we can have is to love people the way our Father loves us."),
    outline_html: "<p><strong>The greatest family resemblance we can have is to love people the way our Father loves us.</strong></p><p>If God is love, what should people <strong>recognize in His children?</strong></p>",
    notes: null,
  },
  {
    position: 13,
    html: imageSlide("learning-to-love-like-family", 13, "A church can have a full calendar and still have people with empty hearts."),
    outline_html: "<p><strong>3. Relationships matter</strong></p><p>&bull; Churches can become so focused on activities, programs, schedules, and traditions that they unintentionally <strong>lose sight of the people</strong> those things are supposed to serve.</p><p>&bull; Programs aren’t bad. They can be wonderful tools.</p><p>&bull; But programs don’t make us a family. <strong>Relationships do.</strong></p><p><strong>A church can have a full calendar and still have people with empty hearts.</strong></p><p>&bull; God’s family thrives when <strong>relationships are valued over programs.</strong></p><p>&bull; Love is <strong>learned through relationships.</strong> Patience, forgiveness, kindness, and grace <strong>become real</strong> as we learn to live together as imperfect brothers and sisters.</p>",
    notes: null,
  },
  {
    position: 14,
    html: imageSlide("learning-to-love-like-family", 14, "Four quick tips for relationships: 1. Listen to understand. 2. Speak to build up. 3. Learn how to help. 4. Be a lighthouse and build bridges."),
    outline_html: "<p><strong>Four quick tips for relationships</strong></p><p><strong>1. Listen to understand.</strong> Instead of preparing our response while someone is talking, try to understand what they’re experiencing.</p><p><strong>2. Speak to build up.</strong> Before responding, consider whether our words will encourage, clarify, help, or unnecessarily wound someone.</p><p><strong>3. Learn how to help.</strong> When we encounter someone struggling, don’t assume there’s nothing we can do. Learn about their situation, pray with them when appropriate, and discover what assistance might be available.</p><p><strong>4. Be a lighthouse and build bridges.</strong> (Jefferson Fisher)</p><p>The important thing is that love becomes something we <strong>intentionally practice.</strong></p>",
    notes: null,
  },
  {
    position: 15,
    html: imageSlide("learning-to-love-like-family", 15, "Love isn’t just something we need more of. It’s something we need to become better at expressing."),
    outline_html: "<p><strong>Love isn’t just something we need more of. It’s something we need to become better at expressing.</strong></p>",
    notes: null,
  },
  {
    position: 16,
    html: imageSlide("learning-to-love-like-family", 16, "We bring our own baggage into the family, too."),
    outline_html: "<p><strong>4. It isn’t about trying harder.</strong></p><p>&bull; <strong>1 John 4:9–11</strong></p><p>&bull; It’s easy to love the <em>idea</em> of family. It’s harder to love <strong>actual people.</strong></p><p>&bull; People come with <strong>baggage.</strong> They have opinions, habits, insecurities, wounds, and expectations.</p><p>&bull; Some people are difficult to <strong>understand.</strong> Some are difficult to <strong>get along with.</strong></p><p>&bull; And sometimes the person we’re struggling to love is someone who has <strong>genuinely hurt us.</strong></p><p>Then there’s <strong>another problem.</strong></p><p><strong>We bring our own baggage into the family, too.</strong></p>",
    notes: null,
  },
  {
    position: 17,
    html: imageSlide("learning-to-love-like-family", 17, "Sometimes we’re the difficult person."),
    outline_html: "<p><strong>Sometimes <em>we’re</em> the difficult person.</strong></p><p>&bull; We want things <strong>our way.</strong> We want to be understood, appreciated, and respected. We want others to accommodate our preferences.</p><p>&bull; And when they don’t, <strong>love becomes difficult.</strong></p>",
    notes: null,
  },
  {
    position: 18,
    html: imageSlide("learning-to-love-like-family", 18, "It’s easy to love people when they fit into our world. The real challenge begins when love asks us to step into theirs."),
    outline_html: "<p><strong>It’s easy to love people when they fit into our world. The real challenge begins when love asks us to step into theirs.</strong></p><p>&bull; <strong>My value begins with the reality that I am loved by God.</strong> That realization can change everything.</p><p>&bull; When I’m <strong>secure in God’s love,</strong> I don’t have to approach every relationship wondering whether someone approves of me.</p><p>&bull; I don’t have to <strong>win an argument</strong> to establish my worth.</p><p>&bull; I don’t have to insist on <strong>getting my way.</strong></p><p>&bull; I can begin to <strong>make room</strong> for other people.</p><p>When we know how deeply we are loved, we become <strong>freer to love others</strong> without making everything about ourselves.</p>",
    notes: null,
  },
  {
    position: 19,
    html: imageSlide("learning-to-love-like-family", 19, "A loving heart gives us the desire to care. A teachable heart helps us learn how."),
    outline_html: "<p><strong>A loving heart gives us the desire to care. A teachable heart helps us learn how.</strong></p><p>If loving people matters to us, then <strong>learning how to love them</strong> should also matter to us, too.</p>",
    notes: null,
  },
  {
    position: 20,
    html: imageSlide("learning-to-love-like-family", 20, "1 John 4:11–12: Dear friends, since God so loved us, we also ought to love one another. No one has ever seen God; but if we love one another, God lives in us and his love is made complete in us."),
    outline_html: "<p><strong>5. What do people experience when they encounter us?</strong></p><p><strong>1 John 4:11–12</strong></p><p>&bull; Our struggle to <strong>show we care</strong></p><p>&bull; Living with God’s spirit <strong>in a cage,</strong> the wrong spirit is free</p><p>&bull; <strong>Piano illustration</strong> (music that can be heard)</p><p>&bull; The difference is using the <strong>right conduit</strong> (life techniques that deliver love).</p>",
    notes: null,
  },
  {
    position: 21,
    html: imageSlide("learning-to-love-like-family", 21, "Love is not a learned technique, but by building good life techniques, we extend our ability to love."),
    outline_html: "<p><strong>Love is not a learned technique, but by building good life techniques, we extend our ability to love.</strong></p><p>The love in our hearts may be genuine, but the <strong>skills we develop</strong> help that love reach other people.</p><p>&bull; God’s love <strong>conquers our human spirit</strong> (the way we do things) so that God can then set His Spirit free to work through us.</p><p>&bull; God’s Spirit is <strong>no longer caged</strong> in us.</p><p>&bull; Listening to the heart of God is evident by <strong>caring for the hearts of His people.</strong></p>",
    notes: null,
  },
  {
    position: 22,
    html: imageSlide("learning-to-love-like-family", 22, "Adoption makes us family. Love teaches us how to live like family."),
    outline_html: "<p><strong>Adoption makes us family. Love teaches us how to live like family.</strong></p><p>Our claim to know God must be <strong>consistent with the way we live.</strong></p>",
    notes: null,
  },
  {
    position: 23,
    html: imageSlide("learning-to-love-like-family", 23, "When our relationships don’t reflect the love of our Father, something in our spiritual lives needs attention."),
    outline_html: "<p><strong>Closing</strong></p><p><strong>When our relationships don’t reflect the love of our Father, something in our spiritual lives needs attention.</strong></p><p>&bull; We belong to <strong>the same Father.</strong> We share <strong>the same faith.</strong> We have received <strong>the same extraordinary love.</strong></p><p>&bull; So why do we sometimes have such difficulty <strong>loving one another?</strong></p><p>&bull; Why do <strong>misunderstandings</strong> become <strong>arguments?</strong></p><p>&bull; Why do <strong>differences</strong> become <strong>divisions?</strong></p><p>&bull; Why do people who genuinely care about one another often struggle to <strong>communicate that they care?</strong></p><p>Perhaps part of the answer is that <strong>we haven’t fully learned to let the love we believe in SHAPE the way we live.</strong></p>",
    notes: null,
  },
  {
    position: 24,
    html: imageSlide("learning-to-love-like-family", 24, "We cannot claim to be listening to the heart of our Father while continually ignoring the hearts of His people."),
    outline_html: "<p><strong>We cannot claim to be listening to the heart of our Father while continually ignoring the hearts of His people.</strong></p><p>The more we learn to <strong>listen to our Father,</strong> the better we can learn to <strong>love His family.</strong></p><p>Are you a good listener? <strong>Whose voice has captured your heart?</strong></p>",
    notes: null,
  },
];

// Lesson 4 deck — the existing title slide as 01, then Joe’s 15 slides (Nov 22) in the
// order of his notes. Each slide’s presenter outline is that stretch of the notes.
const thankfulToBeHisSlides: SeedSlideInput[] = [
  {
    position: 1,
    html: imageSlide("thankful-to-be-his", 1, "The Family of God: Thankful to Be His. 1 John 3:1, November 22, 2026."),
    outline_html: "<p><strong>Thankful to Be His — The Family of God, Lesson 4</strong></p><p><strong>Story intro: the power of people’s presence</strong></p><p>&bull; So glad to have my daughters in town.</p><p>&bull; The mere presence of people we love makes the day so much better.<br>&ndash; Happy wife: Tessa has worked so hard to prepare for their arrival.<br>&ndash; She “completes me” — that would be a good line for a movie.<br>&ndash; The anticipation of our kids coming home was staggering.<br>&ndash; <strong>Christmas with the Kranks.</strong><br>&ndash; I love the energy: we ate more and couldn’t stop talking about the things we had to do.<br>&ndash; We may have been sick, but no time for that, we just ignored it.</p><p>&bull; <strong>It’s like going to the doctor’s office.</strong><br>&ndash; You feel horrible; if you didn’t, you wouldn’t have gone there.<br>&ndash; The nurse takes your vitals and now you feel even worse.<br>&ndash; You sit in the room waiting for the doctor, you feel really crummy.<br>&ndash; But when the doctor walks in — ah, finally, you start feeling better. Just the presence of the doctor screams, <strong>help has arrived.</strong><br>&ndash; A good doctor gets to the root of the problem (<strong>thankfulness lies in the root of our identity</strong>).</p><p>Today we look at: <strong>generosity, abundance, extravagance.</strong></p><p>&bull; We’ve been given something much greater than what we might have imagined.<br>&bull; The difference made when someone says to us: <strong>This is your home. This is your family.</strong></p>",
    notes: null,
  },
  {
    position: 2,
    html: imageSlide("thankful-to-be-his", 2, "1 John 3:1: See what great love the Father has lavished on us, that we should be called children of God! And that is what we are!"),
    outline_html: "<p><strong>Primary text: 1 John 3:1</strong></p><p>“See what great love the Father has lavished on us, that we should be called children of God! And that is what we are!” — NIV</p><p>Thanksgiving is usually about recognizing <strong>what we’ve received.</strong></p><p>&bull; But John invites us to marvel at <strong>who we’ve become</strong> because of the Father’s love.<br>&bull; John spotlights a unique quality of God to move our thankfulness to a completely new level.</p>",
    notes: null,
  },
  {
    position: 3,
    html: imageSlide("thankful-to-be-his", 3, "There’s a difference between having something and being someone."),
    outline_html: "<p><strong>Getting adopted (Romans 8:15),</strong> taking on the family name. Finally being part of a family that cares for you, where you matter, where you have a place.</p><p>&bull; The paperwork is filled out, the forms are signed, a judge declares you a family.<br>&bull; Things are different now&hellip;<br>&ndash; You get a new last name.<br>&ndash; You eat the <strong>food</strong> this family eats, take on expressions and language that resemble this family.<br>&ndash; Take <strong>pictures</strong> with the family; you’re in the Christmas cards that go out&hellip;<br>&ndash; <strong>Reunions</strong>: more family, more pictures.</p><p>Somewhere in this whole process it moves from <strong>having</strong> a new family to <strong>being</strong> a member of a new family.</p><p><strong>There’s a difference between having something and being someone.</strong></p>",
    notes: null,
  },
  {
    position: 4,
    html: imageSlide("thankful-to-be-his", 4, "What if our deepest gratitude comes from something life cannot take away?"),
    outline_html: "<p>Most of our Thanksgiving conversations revolve around <strong>things we have</strong>: family, health, homes, food, friendships, opportunities.</p><p>&bull; <strong>Hard truth:</strong> a person can lose a job, experience financial hardship, lose someone they love, or face a serious illness. Suddenly, the list of things they’re thankful for becomes shorter.<br>&ndash; No more Taco Tuesday.<br>&ndash; If it’s right before Christmas, trim your 10 items to the 1 “maybe,” not guaranteed.</p><p><strong>What if our deepest gratitude comes from something life cannot take away?</strong></p><p>What if our gratitude was anchored in something that actually got stronger when life’s blessings get shorter?</p><p>That’s the remarkable difference between gratitude rooted in <strong>circumstances</strong> and gratitude rooted in <strong>identity.</strong></p>",
    notes: null,
  },
  {
    position: 5,
    html: imageSlide("thankful-to-be-his", 5, "Lavished: generosity, abundance, extravagance. 1 John 3:1: See what great love the Father has lavished on us, that we should be called children of God! And that is what we are!"),
    outline_html: "<p><strong>There is some astonishing language in 1 John 3:1</strong></p><p>That word <em>lavished</em> suggests <strong>generosity, abundance, extravagance.</strong> Something given beyond what we might have imagined.</p><p>&bull; The cup is overflowing.</p>",
    notes: null,
  },
  {
    position: 6,
    html: imageSlide("thankful-to-be-his", 6, "See what kind of love. The Greek language is attempting to convey wonder at the extraordinary nature of God’s love."),
    outline_html: "<p>The underlying Greek expression is closer to <strong>“See what kind of love,”</strong> conveying <strong>wonder</strong> at the extraordinary nature of that love.</p><p>&bull; This is not ordinary love; it’s love to the utmost degree.</p><p>John seems almost amazed by what he’s describing.</p><p>&bull; Have you ever shared good news with someone and knew that what you were saying was bigger than your words?<br>&bull; It’s like telling someone about the girl you want to propose to — “she completes me.”</p>",
    notes: null,
  },
  {
    position: 7,
    html: imageSlide("thankful-to-be-his", 7, "1 John 3:1: See what great love the Father has lavished on us, that we should be called children of God! And that is what we are!"),
    outline_html: "<p>And then comes the statement:</p><p><strong>“And that is what we are!”</strong></p><p>John doesn’t leave us wondering whether being God’s children is merely a nice religious expression.</p><p>There’s a difference between someone telling you, <strong>“You’re always welcome at our house,”</strong> and someone saying, <strong>“This is your home. You’re family.”</strong></p><p>&bull; You don’t have to ring the doorbell.</p><p><strong>One is hospitality. The other is identity.</strong></p>",
    notes: null,
  },
  {
    position: 8,
    html: imageSlide("thankful-to-be-his", 8, "God hasn’t simply given us something to be thankful for. He’s given us someone to belong to."),
    outline_html: "<p><strong>God hasn’t simply given us something to be thankful for. He’s given us someone to belong to.</strong></p>",
    notes: null,
  },
  {
    position: 9,
    html: imageSlide("thankful-to-be-his", 9, "The gift becomes greater when we understand the giver."),
    outline_html: "<p><strong>The gift becomes greater when we understand the giver</strong></p><p>There’s a difference between the <em>price</em> of a gift and the <em>love behind it.</em></p><p><strong>The Christmas gift to Nife, Paul, and Joe.</strong></p><p><strong>Gift illustration</strong><br>&bull; Imagine a father who has very little money but saves for months to buy something meaningful for his child.<br>&bull; The child may enjoy the gift without knowing anything about the sacrifice.<br>&bull; Years later, the child discovers what the father went through to provide it.<br>&bull; The gift hasn’t changed.<br>&bull; <strong>But its meaning has.</strong></p>",
    notes: null,
  },
  {
    position: 10,
    html: imageSlide("thankful-to-be-his", 10, "1 John 3:1: John marvels at the Father’s love."),
    outline_html: "<p>That’s the message: in 1 John 3:1, <strong>John marvels at the Father’s love.</strong></p><p>&bull; John gets it and he wants you to get it.</p><p>Earlier, in 1 John 3:16, he explains how we recognize that love:</p><p><strong>“This is how we know what love is: Jesus Christ laid down his life for us.”</strong></p><p>The cross tells us <strong>how far the Father’s love was willing to go</strong> to bring us into His family.</p>",
    notes: null,
  },
  {
    position: 11,
    html: imageSlide("thankful-to-be-his", 11, "Sometimes we don’t fully appreciate a gift until we discover the love that went into giving it."),
    outline_html: "<p><strong>Sometimes we don’t fully appreciate a gift until we discover the love that went into giving it.</strong></p><p>&bull; As a child we love getting gifts, but as an adult — better yet, as a parent — we come to understand what goes into giving those gifts.<br>&bull; As a child, love is appreciated at a simpler level. As we mature in our understanding of God’s love, we begin to see it from a <strong>giver’s</strong> perspective: a Father’s sacrifice.</p>",
    notes: null,
  },
  {
    position: 12,
    html: imageSlide("thankful-to-be-his", 12, "It can produce contentment without everything being perfect, joy without everything going our way, peace without having all the answers."),
    outline_html: "<p><strong>Gratitude changes the way we experience ordinary life</strong></p><p>The two brothers in the story of the prodigal son, Luke 15, play out in two different ways.</p><p>&bull; Two people experience the exact same thing.<br>&bull; They wake up in similar circumstances, face similar problems, and receive similar blessings.<br>&bull; As adults, one chose to stay at home; the younger son chose to take his inheritance and squander it.<br>&bull; At the end of the story, one son felt as if staying home was meaningless, but the younger son, after a series of bad decisions, came to realize the true blessing of home in his father’s house.</p><p>What changed? <strong>Their awareness of what they possess in the father’s home.</strong></p><p>“Knowing” we are God’s children makes all the difference.</p><p>&bull; It doesn’t eliminate difficulties. But it can change the way we carry them.<br>&bull; It can produce <strong>contentment</strong> without everything being perfect.<br>&bull; <strong>Joy</strong> without everything going our way.<br>&bull; <strong>Peace</strong> without having all the answers.</p>",
    notes: null,
  },
  {
    position: 13,
    html: imageSlide("thankful-to-be-his", 13, "Gratitude doesn’t always change what is happening around us. But it changes what is happening within us."),
    outline_html: "<p><strong>Gratitude doesn’t always change what is happening around us. But it changes what is happening within us.</strong></p>",
    notes: null,
  },
  {
    position: 14,
    html: imageSlide("thankful-to-be-his", 14, "The One who created the universe invites us into a relationship so personal that we can call Him Father."),
    outline_html: "<p><strong>The extraordinary privilege of calling God Father</strong></p><p>We often use the words <em>God, Lord, Creator,</em> and <em>Almighty.</em> Those words communicate power, authority, majesty, and greatness.</p><p>And then Jesus teaches us to address this same God as <strong>Father.</strong></p><p>Think about that contrast.</p><p><strong>The One who created the universe invites us into a relationship so personal that we can call Him Father.</strong></p><p>That’s not a small privilege. It’s extraordinary.</p>",
    notes: null,
  },
  {
    position: 15,
    html: imageSlide("thankful-to-be-his", 15, "The One who holds the universe in His hands has made room for us in His heart."),
    outline_html: "<p>Imagine a child whose father holds a position of tremendous responsibility or authority.</p><p>&bull; To everyone else, that man may be addressed with formal titles.<br>&bull; But when the child comes running into the room, the child doesn’t call out those titles.<br>&bull; The child says, <strong>“Dad!”</strong></p><p>The relationship changes everything.</p><p>&bull; <strong>The child has access that isn’t based on position, wealth, or achievement.</strong><br>&bull; <strong>It’s based on belonging.</strong></p><p>And that brings us back to John’s declaration: <strong>“And that is what we are!”</strong></p><p><strong>The One who holds the universe in His hands has made room for us in His heart.</strong></p>",
    notes: null,
  },
  {
    position: 16,
    html: imageSlide("thankful-to-be-his", 16, "Perhaps the secret to a thankful heart isn’t trying harder to be grateful. Perhaps it’s seeing more clearly how deeply we are loved. 1 John 3:1."),
    outline_html: "<p><strong>Closing</strong></p><p>There’s something about Thanksgiving that can make it almost become an obligation. We tell people to be thankful. We remind them to count their blessings. We encourage them to express appreciation. Those are all good things.</p><p>But notice that <strong>1 John 3:1 doesn’t begin with a command to be grateful.</strong> It begins with an invitation to look.</p><p><strong>“See what great love&hellip;”</strong></p><p>John draws our attention to something so wonderful that gratitude becomes the natural response.</p><p>It’s the difference between telling someone to appreciate a beautiful sunset and inviting them outside to see one. You don’t have to persuade someone to admire something beautiful once they truly see it.</p><p><strong>Perhaps the secret to a thankful heart isn’t trying harder to be grateful. Perhaps it’s seeing more clearly how deeply we are loved.</strong> 1 John 3:1</p>",
    notes: null,
  },
];

// Lesson 5 deck — Joe’s 14 slides (Nov 29), title slide first, in the order of his notes.
// Each slide’s presenter outline is that stretch of the notes.
const theFamilyBusinessSlides: SeedSlideInput[] = [
  {
    position: 1,
    html: imageSlide("the-family-business", 1, "The Family of God: The Family Business. Our participation in His purpose. Luke 2:49, November 29, 2026."),
    outline_html: "<p><strong>The Family Business — The Family of God, Lesson 5</strong></p><p>Today is the last lesson in The Family of God series.</p><p>&bull; December series: <strong>Gifts Worth Giving.</strong></p>",
    notes: null,
  },
  {
    position: 2,
    html: imageSlide("the-family-business", 2, "Good business is not just about what you have. It’s about what you do with what you have."),
    outline_html: "<p><strong>“Good business is not just about what you have. It’s about what you do with what you have.”</strong></p><p>It’s kind of strange coming to church to learn about “business.”</p><p>&bull; Everything we do pretty much involves business.<br>&bull; Lights, food, clothes, sports, transportation, the holidays, etc.</p>",
    notes: null,
  },
  {
    position: 3,
    html: imageSlide("the-family-business", 3, "Bad business: Macy’s Thanksgiving Parade. Half a million dollars in helium alone. Then they had to deflate the balloons and repeat the entire process."),
    outline_html: "<p><strong>Be careful with bad business.</strong> What is bad business, hmmm?</p><p><strong>Macy’s Thanksgiving Parade</strong><br>&ndash; The balloons were inflated on Wednesday to be ready for Thursday. Two hours after they were inflated, the parade was moved to Saturday.<br>&ndash; Inflating the balloons normally costs approximately <strong>half a million dollars in helium alone.</strong><br>&ndash; Shortly after inflation began Wednesday, the parade was postponed.<br>&ndash; They had to deflate the balloons and repeat the entire process.</p>",
    notes: null,
  },
  {
    position: 4,
    html: imageSlide("the-family-business", 4, "The Riverwalk: the ones we bought."),
    outline_html: "<p><strong>The Riverwalk pics</strong></p><p>&ndash; My wife and I were eating at the Riverwalk. A girl asked us if she could take pictures of us.<br>&ndash; I knew she was going to throw the unbought pictures away, so I suggested she just throw them in with the ones we bought. In the end, she did.</p>",
    notes: null,
  },
  {
    position: 5,
    html: imageSlide("the-family-business", 5, "The ones we did not buy."),
    outline_html: "<p><strong>Black and white pics.</strong></p><p>&ndash; These were the pics we did not buy.</p>",
    notes: null,
  },
  {
    position: 6,
    html: imageSlide("the-family-business", 6, "You can live in the Father’s house without learning the Father’s ways."),
    outline_html: "<p><strong>The prodigal son, the younger son.</strong></p><p>&ndash; The father planned, saved, and provided. The younger son took and wasted money.<br>&ndash; He had the right role model, but something was still lacking.<br>&ndash; <strong>“You can live in the Father’s house without learning the Father’s ways.”</strong><br>&ndash; “Being close to the Father doesn’t mean you’ve learned to think like the Father.”<br>&ndash; “You can inherit the Father’s wealth without inheriting the Father’s wisdom.”</p><p><strong>Hard reality:</strong> “It’s possible to enjoy the blessings of the family without embracing the values of the family.”</p>",
    notes: null,
  },
  {
    position: 7,
    html: imageSlide("the-family-business", 7, "Stephen Covey: The 7 Habits. 1 Be Proactive. 2 Begin with the End in Mind. 3 Put First Things First. 4 Think Win-Win. 5 Seek First to Understand. 6 Synergize. 7 Sharpen the Saw."),
    outline_html: "<p><strong>Stephen Covey</strong> did some serious research to identify traits of success: “The Seven Habits.”</p><p>He reviewed approximately <strong>200 years</strong> of literature on success, leadership, and personal effectiveness. Lasting success was rooted not merely in techniques or personality, but in timeless principles of <strong>character, integrity, responsibility, and human relationships.</strong></p><p>1. <strong>Be Proactive</strong> — take responsibility rather than wait for things to happen.<br>2. <strong>Begin with the End in Mind</strong> — have a clear vision of what you want to accomplish.<br>3. <strong>Put First Things First</strong> — prioritize what is important, not just what is urgent.<br>4. <strong>Think Win-Win</strong> — look for solutions that benefit everyone.<br>5. <strong>Seek First to Understand, Then to Be Understood</strong> — listen first.<br>6. <strong>Synergize</strong> — accomplish more by working together and valuing each other’s strengths.<br>7. <strong>Sharpen the Saw</strong> — continually renew yourself physically, mentally, emotionally, and spiritually.</p>",
    notes: null,
  },
  {
    position: 8,
    html: imageSlide("the-family-business", 8, "There are expectations in the Kingdom. 2 Thessalonians 3:10: The one who is unwilling to work shall not eat. Ecclesiastes 9:10: Whatever your hand finds to do, do it with all your might. Romans 12:11: Never be lacking in zeal, but keep your spiritual fervor, serving the Lord. 1 Peter 4:10: Each of you should use whatever gift you have received to serve others."),
    outline_html: "<p><strong>There Are Expectations in the Kingdom</strong></p><p>&bull; <strong>2 Thessalonians 3:10</strong> — “The one who is unwilling to work shall not eat.”<br>&bull; <strong>Ecclesiastes 9:10</strong> — “Whatever your hand finds to do, do it with all your might.”<br>&bull; <strong>Romans 12:11</strong> — “Never be lacking in zeal, but keep your spiritual fervor, serving the Lord.”<br>&bull; <strong>1 Peter 4:10</strong> — “Each of you should use whatever gift you have received to serve others.”</p><p><strong>Parable of the Talents — Matthew 25:14–30</strong><br>&bull; Different abilities.<br>&bull; Different responsibilities.<br>&bull; <strong>The same expectation of faithfulness.</strong></p><p>The expectation is not that everyone accomplish the same thing, but that everyone does something with what God has entrusted to them.</p>",
    notes: null,
  },
  {
    position: 9,
    html: imageSlide("the-family-business", 9, "Being blessed with resources and being responsible with resources are two different things."),
    outline_html: "<p><strong>“Being blessed with resources and being responsible with resources are two different things.”</strong></p><p><strong>“God doesn’t expect the same from everyone, but He expects something from everyone.”</strong></p><p>(Verse of the series) <strong>Romans 8:15</strong> — we are adopted into sonship.<br>&ndash; <strong>The Father’s business becomes our business.</strong><br>&ndash; Expectations: how does He do things, what are best practices, does He allow creativity, does He have a vision for His people, His kingdom?<br>&ndash; We see this expectation in Jesus’ teachings. When Jesus teaches about the kingdom, He uses a business analogy: the parable of the talents (Matthew 25:14–30).</p>",
    notes: null,
  },
  {
    position: 10,
    html: imageSlide("the-family-business", 10, "Luke 2:49, KJV: I must be about my Father’s business. We don’t just belong to the family. We belong to everything the family is and stands for."),
    outline_html: "<p>Jesus understood something about His identity even as a child.</p><p>&ndash; He belonged to His Father, and His life had a purpose.<br>&ndash; Every family has something that matters to them, something they work toward.<br>&ndash; God’s family is no different. We have a purpose beyond simply gathering together.<br>&ndash; <strong>We aren’t just invited into God’s house. We’re invited to participate in His work.</strong></p><p><strong>Luke 2:49 — “I must be about my Father’s business.” (KJV)</strong></p><p><strong>We don’t just belong to the family. We belong to everything the family is and stands for.</strong></p>",
    notes: null,
  },
  {
    position: 11,
    html: imageSlide("the-family-business", 11, "Luke 19:10, NIV: For the Son of Man came to seek and to save the lost."),
    outline_html: "<p><strong>Jesus had a job to do. He knew exactly what His mission was.</strong></p><p><strong>Luke 19:10 — “For the Son of Man came to seek and to save the lost.” (NIV)</strong></p><p>What exactly is God’s business? Jesus answered that question through the way He lived.</p><p>&bull; He noticed people others overlooked.<br>&bull; He reached people others had given up on.<br>&bull; He brought hope, healing, forgiveness, and belonging.<br>&bull; His mission was to bring people back to the Father.</p><p><strong>The Father’s business has always been about bringing His children home.</strong></p>",
    notes: null,
  },
  {
    position: 12,
    html: imageSlide("the-family-business", 12, "Old photos of the pharmacy: It was a place where people found healing."),
    outline_html: "<p><strong>Closing</strong></p><p><strong>What do you see when you look at businesses and see their workers?</strong></p><p>&ndash; Just yesterday we were at a store. We went to a counter to check out and waited and waited.<br>&ndash; We got tired of waiting, so my wife found an employee nearby visiting with people. We asked her if she could call someone to help us at the counter, only to find out that was her job.<br>&ndash; She had seen us standing at the counter for a long time but never came.<br>&ndash; <strong>What do people see when they see us as members and servants in God’s kingdom?</strong></p><p><strong>Just the other day my wife and I visited this drug store.</strong></p><p>&ndash; This store was really “cranking out” meds during the sixties.<br>&ndash; Sick people flooded this store for meds to cure their illnesses.<br>&ndash; <strong>“It was a place where people found healing.”</strong></p>",
    notes: null,
  },
  {
    position: 13,
    html: imageSlide("the-family-business", 13, "Times may change, and the way we do things may change, but the business remains the same."),
    outline_html: "<p><strong>“Times may change, and the way we do things may change, but the business remains the same.”</strong></p>",
    notes: null,
  },
  {
    position: 14,
    html: imageSlide("the-family-business", 14, "The pharmacy today, serving coffee: Times have changed, the building has changed, the purpose has not."),
    outline_html: "<p><strong>We entered this store for coffee.</strong></p><p>&ndash; Today, this drug store makes people’s day by providing coffee, pastries, and breakfast.<br>&ndash; <strong>Times have changed, the building has changed, the purpose has not.</strong><br>&ndash; People come for a different reason, but people walk out with something that makes their day better.<br>&ndash; Today, people go in, sit, stay, talk, and visit. It’s a great place to be, to make your day better.</p>",
    notes: null,
  },
];

// Gifts Worth Giving, Lesson 1 deck — Joe's 16 slides (Dec 6), title first, in the order of
// his notes. Each slide's presenter outline is that stretch of the notes.
const P = "the-gift-of-perspective";
const theGiftOfPerspectiveSlides: SeedSlideInput[] = [
  {
    position: 1,
    html: imageSlide(P, 1, "The Gift of Perspective: Seeing the Bigger Picture."),
    outline_html: "<p><strong>Gifts Worth Giving — Lesson 1: The Gift of Perspective</strong></p><p><strong>Central idea:</strong> One of the greatest gifts we can give another person is to help them see something they have not yet learned to see.</p><p>&ndash; Do you recall all the things you knew before you went to school?<br>&ndash; In fact, school was a waste of your time.</p>",
    notes: null,
  },
  {
    position: 2,
    html: imageSlide(P, 2, "Opening: We don’t always know what we think we know."),
    outline_html: "<p><strong>Opening: We Don’t Always Know What We Think We Know</strong> <em>(4 minutes)</em></p><p><strong>The high school student</strong> <em>(Not knowing what you don’t know.)</em><br>&bull; Your experience teaching in rural communities.<br>&bull; Students questioning the relevance of education.<br>&bull; They already know what they want to do with their lives.<br>&bull; They believe they know enough to make that decision.</p><p><strong>The couple preparing to become parents</strong> <em>(Becoming loyal to previous conclusions.)</em><br>&bull; Reading books, attending workshops and developing parenting philosophies.<br>&bull; Making decisions before experiencing parenthood.<br>&bull; Eventually having children and encountering realities they had not anticipated.<br>&bull; Remaining committed to their original conclusions.</p><p><strong>The convenience store job</strong> <em>(Judging something without understanding it from the inside.)</em><br>&bull; Your experience attending Bible college.<br>&bull; From the outside, it appeared to be a relatively easy job.<br>&bull; Once employed, you discovered everything involved in operating the store.<br>&bull; Stocking shelves, cleaning, serving customers and managing responsibilities.</p>",
    notes: null,
  },
  {
    position: 3,
    html: imageSlide(P, 3, "In fact, spiritual maturity is learning to give the things of God the importance that God gives them."),
    outline_html: "<p><strong>2. God Has Always Been Helping Us To See More Clearly</strong></p><p><strong>In fact, spiritual maturity is learning to give the things of God the importance that God gives them.</strong></p>",
    notes: null,
  },
  {
    position: 4,
    html: imageSlide(P, 4, "God’s message and intentions are undeniable. Moses, Exodus 31:18: God provides written instruction. The prophets, Jeremiah 7:3–11: practices disconnected from righteous living. Jesus, John 1:18 and John 14:8–9: comes to make the Father known."),
    outline_html: "<p><strong>God’s message and intentions are undeniable.</strong></p><p>&bull; <strong>Moses — Exodus 31:18:</strong> God provides written instruction.<br>&bull; <strong>The prophets — Jeremiah 7:3–11:</strong> God challenges people whose religious practices have become disconnected from righteous living.<br>&bull; <strong>Jesus — John 1:18:</strong> Jesus comes to make the Father known.<br>&bull; <strong>John 14:8–9:</strong> Jesus tells Philip that anyone who has seen Him has seen the Father.</p><p>Jesus didn’t simply come to give humanity more religious information. He came to reveal the Father and demonstrate what <strong>godliness actually looks like</strong>.</p>",
    notes: null,
  },
  {
    position: 5,
    html: imageSlide(P, 5, "What is a perspective? A way of seeing and/or understanding something. Truth doesn’t change but my understanding of it can."),
    outline_html: "<p><strong>Jesus challenged established perspectives</strong></p><p><strong>What is a perspective?</strong><br>&ndash; A way of seeing and/or understanding something.<br>&nbsp;&nbsp;&ndash; What I think is right/wrong.<br>&nbsp;&nbsp;&ndash; What I understand to be true; <strong>truth doesn’t change</strong> but my understanding of it can.<br>&nbsp;&nbsp;&ndash; Discerning hinges on perspective.<br>&ndash; Having various perspectives allows you to see a situation from different points of view.<br>&nbsp;&nbsp;&ndash; In reality, we better minister by understanding their perspective on a given problem or issue.<br>&nbsp;&nbsp;&ndash; <strong>Jesus became human in order to</strong> relate to what it means to be human, to know temptation, to have to exercise discipline, compassion, to study, to learn, etc.<br>&nbsp;&nbsp;&ndash; Jesus did not challenge us to live a life He was unwilling to live Himself.<br>&ndash; A godly perspective moves you to do God’s will in spite of other people’s preference.<br>&nbsp;&nbsp;&ndash; Jesus said, “Woe to you when everyone speaks well of you…” — Luke 6:26<br>&nbsp;&nbsp;&ndash; When others don’t understand you, you may get criticized.</p><p><strong>Matthew 9:10–13 — Eating with sinners.</strong> The religious leaders questioned why Jesus associated with certain people.<br>&ndash; Jesus responded by emphasizing mercy rather than sacrifice.<br>&ndash; If religious people can’t get it right, then how can we be the light?</p><p><strong>Mark 3:1–6 — Healing on the Sabbath.</strong> The religious leaders were so committed to their understanding of the Sabbath that they struggled to recognize the goodness of healing a man.</p><p>Notice that <strong>Jesus was not abandoning God’s truth. He was correcting people’s understanding of it.</strong></p>",
    notes: null,
  },
  {
    position: 6,
    html: imageSlide(P, 6, "We can become so committed to what we believe about God that we stop allowing God to teach us."),
    outline_html: "<p><strong>Gold Nugget: We can become so committed to what we believe about God that we stop allowing God to teach us.</strong></p><p>&ndash; Truth is the foundation for a healthy perspective. <strong>John 8:31–32</strong><br>&ndash; Jesus was helping people break free from perspectives that kept them from fully understanding God.</p>",
    notes: null,
  },
  {
    position: 7,
    html: imageSlide(P, 7, "Changing our perspective: from the temple to the people. Exodus 25:8, 1 Kings 8:10–11, 27, John 4:19–24, Matthew 27:50–51, Acts 17:24, 1 Corinthians 3:16–17, Ephesians 2:19–22."),
    outline_html: "<p><strong>3. Truth Leads To Understanding The Difference Between What Is Sacred and What Is Useful</strong></p><p><em>Changing our perspective</em> — <strong>A. From the temple to the people</strong></p><p>&bull; <strong>Exodus 25:8</strong> — God instructs Israel to build a sanctuary.<br>&bull; <strong>1 Kings 8:10–11, 27</strong> — God’s glory fills the temple, although no building can contain Him.<br>&bull; <strong>John 4:19–24</strong> — Jesus shifts the emphasis from the location of worship to worshiping in spirit and truth.<br>&bull; <strong>Matthew 27:50–51</strong> — The temple curtain is torn in two. <strong>What once required restricted access, Jesus opened to all who come to God through Him.</strong><br>&bull; <strong>Acts 17:24</strong> — God does not dwell in temples built by human hands.<br>&bull; <strong>1 Corinthians 3:16–17</strong> — God’s people are His temple. His Spirit lives in us.<br>&bull; <strong>Ephesians 2:19–22</strong> — We are being built together into a dwelling place for God.</p>",
    notes: null,
  },
  {
    position: 8,
    html: imageSlide(P, 8, "The building is where the believers gather. The people are where God dwells."),
    outline_html: "<p>The New Testament does not designate Christian meeting places as sacred in the same sense as the Old Testament temple.</p><p><strong>Gold Nugget: The building is where the believers gather. The PEOPLE are where God dwells.</strong></p>",
    notes: null,
  },
  {
    position: 9,
    html: imageSlide(P, 9, "At best, buildings where Christians meet are tools to be used in the kingdom. Different purposes. Properly or improperly. More effective. Not the mission. The purpose they serve."),
    outline_html: "<p><strong>B. At best, buildings where Christians meet are tools to be used in the kingdom.</strong></p><p><em>Physical illustration — Home Depot tools:</em> hammer, cordless drill, level, tape measure, circular saw.</p><p>&bull; Different tools serve <strong>different purposes</strong>.<br>&bull; Tools can be used <strong>properly</strong> or <strong>improperly</strong>.<br>&bull; Better tools can help us become <strong>more effective</strong>.<br>&bull; Tools are <strong>not the mission</strong>; they <strong>help us accomplish the mission</strong>.<br>&bull; We should never become more <strong>attached</strong> to our tools than to the <strong>purpose they serve</strong>.</p><p><strong>1 Peter 4:10</strong> — Use whatever gift you have received to serve others as faithful stewards of God’s grace.<br><strong>1 Corinthians 9:19–23</strong> — Paul’s willingness to adapt his approach in order to reach people.</p><p>Tools to include: our talents and abilities; our financial resources; our technology; community events and holidays; our church building; opportunities to connect with people.</p>",
    notes: null,
  },
  {
    position: 10,
    html: imageSlide(P, 10, "1 Corinthians 10:23–24, 31–33. There are biblical boundaries. Scripture: Does it violate a biblical teaching? Does it align with God’s vision to reach people? Mission and purpose: Is it beneficial, does it move us in the right direction? Does it help us accomplish our mission? Does it help us maintain relevance?"),
    outline_html: "<p><strong>C. There are biblical boundaries</strong></p><p>Flexibility does not mean abandoning biblical standards.</p><p><strong>1 Corinthians 10:23–24, 31–33</strong> (guiding passage)</p><p><strong>Scripture:</strong><br>&ndash; Does it violate a biblical teaching?<br>&ndash; Does it align with God’s vision to reach people?</p><p><strong>Mission and purpose:</strong><br>&ndash; Is it beneficial, does it move us in the right direction?<br>&ndash; Does it help us accomplish our mission?<br>&ndash; Does it help us maintain relevance?</p>",
    notes: null,
  },
  {
    position: 11,
    html: imageSlide(P, 11, "We must never compromise God’s truth, but we must always be willing to reconsider our understanding of it."),
    outline_html: "<p><strong>Gold Nugget: We must never compromise God’s truth, but we must always be willing to reconsider our understanding of it.</strong></p><p><strong>Handout #1</strong></p>",
    notes: null,
  },
  {
    position: 12,
    html: imageSlide(P, 12, "Learning to give one another this gift. Proverbs 18:13: Answering before listening. Proverbs 18:17: The first account seems right until another perspective is heard. James 1:19: Be quick to listen and slow to speak and become angry."),
    outline_html: "<p><strong>4. The Holiday Season, Give the Gift of Perspective</strong> <em>(6 minutes)</em></p><p>Now return to the three opening illustrations.</p><p><strong>The student:</strong> What could someone with greater experience help him see?<br><strong>The parents:</strong> Could they grow without feeling that they had betrayed their original convictions?<br><strong>The convenience store:</strong> How different might our judgments be if we understood what was happening behind the scenes?</p><p><strong>Learning to give one another this gift</strong><br><strong>Proverbs 18:13</strong> — Answering before listening.<br><strong>Proverbs 18:17</strong> — The first account seems right until another perspective is heard.<br><strong>James 1:19</strong> — Be quick to listen and slow to speak and become angry.</p><p>Before you criticize a decision someone has made, give them the opportunity to help you understand why they made it.</p>",
    notes: null,
  },
  {
    position: 13,
    html: imageSlide(P, 13, "Understanding someone’s perspective does not obligate you to agree with them, but it may change how you respond to them."),
    outline_html: "<p><strong>Understanding someone’s perspective does not obligate you to agree with them, but it may change how you respond to them.</strong></p><p><strong>Handout #2</strong></p><p>This lesson is not simply about gaining perspective; it is about establishing a healthier church culture.</p>",
    notes: null,
  },
  {
    position: 14,
    html: imageSlide(P, 14, "Never become so committed to who you have been that you close the door to who you could become."),
    outline_html: "<p><strong>CLOSING: God Puts Great Role Models All Around Us To Motivate Us To Embrace New Perspectives.</strong></p><p><strong>Conversations and observations can be a means of gaining perspective.</strong></p><p>In my family, we grew up with GM automobiles.<br>&ndash; So when I bought my first car, I only looked at Chevys.<br>&ndash; Ford meant, Found On Road Dead.</p><p>In my Dad’s last few years, he bought a Ford truck.<br>&ndash; It’s parked in the front yard.<br>&ndash; The color is “baby blue.”<br>&ndash; It’s long wheelbase.<br>&ndash; Nothing about that truck is right.</p><p>And he also enrolled in a class to study English.<br>&ndash; A man that only went to first grade for a few weeks enrolled to take a class at 80.<br>&ndash; I never asked him, but it’s possible that he bought the truck to go to class, which was 15 miles away in nearby Floresville, TX.</p><p>All my life I thought my Dad was locked in to Chevy, I thought he was done learning, that he would never speak English fluently.<br>&ndash; My perception of who he was, was only my perception, not his vision of what he wanted to accomplish.<br>&ndash; <strong>Show picture of Dad.</strong></p><p><strong>Never become so committed to who you have been that you close the door to who you could become.</strong></p>",
    notes: null,
  },
  {
    position: 15,
    html: imageSlide(P, 15, "Jesus came to show us: 1 the Father. 2 Righteousness. 3 Compassion. 4 What really matters to God and what doesn’t matter. 5 How to have a relationship with God over practicing religion. 6 God is not simply concerned with whether we are right, but with whether we are becoming righteous."),
    outline_html: "<p><strong>Jesus came to show us…</strong></p><p>1. The Father<br>2. Righteousness<br>3. Compassion<br>4. What really matters to God and what doesn’t matter.<br>5. How to have a relationship with God over practicing religion.<br>6. <strong>God is not simply concerned with whether we are right, but with whether we are becoming righteous.</strong></p><p><strong>Handout #3</strong></p>",
    notes: null,
  },
  {
    position: 16,
    html: imageSlide(P, 16, "Today, the greatest gift you can give this holiday season and all year long is the gift of perspective. Help people see more. Help people see beyond their own perspective. Help people discover the joy of having God as a Father."),
    outline_html: "<p>Today, God wants <strong>YOU</strong> to have a healthy perspective of who He is and what being a disciple is all about.</p><p><strong>Today, the greatest gift you can give this holiday season and all year long is the gift of perspective.</strong><br>&ndash; Help people see more.<br>&ndash; Help people see beyond their own perspective.<br>&ndash; Help people discover the joy of having God as a Father.</p>",
    notes: null,
  },
];

// Gifts Worth Giving, Lesson 2 deck — Joe's 13 slides (Dec 20). Each slide's presenter
// outline is that stretch of his notes ("ON SCREEN · NN").
const H = "the-gift-of-hope";
const theGiftOfHopeSlides: SeedSlideInput[] = [
  {
    position: 1,
    html: imageSlide(H, 1, "The Gift of Hope: Helping Others See What Could Be."),
    outline_html: "<p><strong>Gifts Worth Giving — Lesson 2: The Gift of Hope</strong> <em>(Romans 15:13)</em></p><p><strong>Transition from the video.</strong> <em>The title stays up. Walk up and let the last chord settle. Take one breath of quiet.</em></p><p>&ldquo;That&rsquo;s our church family. Around a fire. Around a table. Sitting with our friends at the nursing home.</p><p>None of that made the news. But in every one of those pictures, someone was carrying a little light into someone else&rsquo;s night.</p><p>That&rsquo;s what this morning is about: <strong>The Gift of Hope.</strong>&rdquo;</p>",
    notes: null,
  },
  {
    position: 2,
    html: imageSlide(H, 2, "When we see what God can do, we begin to see what life can become."),
    outline_html: "<p><strong>Opening: the lens and the darkness</strong></p><p><em>A few comments about the previous lesson, The Gift of Perspective.</em></p><p>&bull; &ldquo;Two weeks ago we said that what we see depends on the lens we&rsquo;re looking through.&rdquo;</p><p>When we stop looking through God&rsquo;s lens, we see the world, and our own lives, through our own eyes.</p><p>The human journey from creation to Jerusalem was a journey from paradise to darkness, in spite of the fact that God was reaching out to humanity.</p><p>Is it possible we struggle to get life right because we make the same mistake people have made for centuries? <strong>We stop living the way we were created to live.</strong></p><p><em>Lead to today&rsquo;s lesson.</em> This hope was introduced in the OT. God has always wanted us to see things clearly.</p><p><strong>When we see what God can do, we begin to see what life can become.</strong></p>",
    notes: null,
  },
  {
    position: 3,
    html: imageSlide(H, 3, "Follow along: Isaiah 9:2, a great light. Luke 2:8–14, the shepherds. Matthew 2:1–2, 9–11, the Magi and the star."),
    outline_html: "<p><strong>Part 1 – God works in the dark</strong></p><p><strong>Isaiah 9:2</strong> — The people walking in darkness have seen a great light.</p><p><em>Two young men read:</em> <strong>Luke 2:8–14</strong> (shepherds) &middot; <strong>Matthew 2:1–2, 9–11</strong> (Magi and the star)</p><p>The people of God had been waiting on the Messiah. <strong>Nobody debated whether He would come. The problem was, when He finally came, hardly anyone noticed.</strong></p><p>God has a way of delivering even when we aren&rsquo;t looking for it.<br>&bull; God is delivering something good today. Do you see it?<br>&bull; Too often we only see it 20 or 30 years later, looking back. By then the moment has passed.<br>&bull; A parent who realizes, once the children are grown, how precious those years were, and that they missed some of them because back then they didn&rsquo;t value those moments.<br>&bull; God has blessings for today. God is a God of today.</p><p><strong>God can be doing something wonderful while we are still surrounded by darkness.</strong></p><p>The shepherds and the Magi were very different people, but both responded to what God revealed to them.</p><p>Scripture doesn&rsquo;t tell us how many people saw or ignored the star. It does tell us that the Magi recognized its significance and responded.</p>",
    notes: null,
  },
  {
    position: 4,
    html: imageSlide(H, 4, "The Christmas story belongs to the noticers."),
    outline_html: "<p><strong>The Christmas story belongs to the noticers.</strong></p><p><em>Will you be a noticer of what God is doing today?</em></p><p><strong>Today:</strong> <em>What might God be providing today that we won&rsquo;t fully appreciate until twenty years from now?</em></p>",
    notes: null,
  },
  {
    position: 5,
    html: imageSlide(H, 5, "Don’t wait until a blessing becomes a memory to recognize its value."),
    outline_html: "<p><strong>Don&rsquo;t wait until a blessing becomes a memory to recognize its value.</strong></p><p>The shepherds ran to see it. The Magi traveled for months to find it. And what they found wasn&rsquo;t a feeling, or an idea. <strong>It was a baby.</strong></p>",
    notes: null,
  },
  {
    position: 6,
    html: imageSlide(H, 6, "Hope has a name. His name is Jesus. Matthew 1:23: Immanuel, God with us. 1 Timothy 1:1: Christ Jesus our hope."),
    outline_html: "<p><strong>Part 2 – Hope has a name</strong></p><p><strong>Hope has a name. His name is Jesus.</strong> <em>(The theological foundation of the lesson.)</em></p><p>&bull; <strong>Matthew 1:23</strong> — Immanuel, God with us.<br>&bull; <strong>1 Timothy 1:1</strong> — Christ Jesus our hope.</p><p>Christian hope is not simply optimism, positive thinking or the expectation that circumstances will improve.</p>",
    notes: null,
  },
  {
    position: 7,
    html: imageSlide(H, 7, "Our hope rests in a person, not in a prediction about our circumstances."),
    outline_html: "<p><strong>Our hope rests in a person, not in a prediction about our circumstances.</strong></p><p>For someone facing declining health, loneliness, financial difficulties or the loss of someone they love, this distinction is especially important.</p>",
    notes: null,
  },
  {
    position: 8,
    html: imageSlide(H, 8, "Hope is not the expectation that tomorrow will be easy. It is the assurance that we will not face tomorrow alone."),
    outline_html: "<p><strong>Hope is not the expectation that tomorrow will be easy. It is the assurance that we will not face tomorrow alone.</strong></p><p><strong>Darkness is not evidence that God is absent.</strong></p><p>So if hope is a person, how does that hope get inside of us? How does it become mine?</p>",
    notes: null,
  },
  {
    position: 9,
    html: imageSlide(H, 9, "Romans 15:13: May the God of hope fill you with all joy and peace as you trust in him, so that you may overflow with hope by the power of the Holy Spirit. (NIV)"),
    outline_html: "<p><strong>Part 3 – Receive hope, then give it</strong></p><p><strong>Romans 15:13</strong> — &ldquo;May the God of hope fill you with all joy and peace as you trust in him, so that you may overflow with hope by the power of the Holy Spirit.&rdquo; (NIV)</p><p>Notice where hope comes from: <strong>the God of hope.</strong> How it gets in: <strong>as you trust in Him.</strong> By what power: <strong>the Holy Spirit.</strong></p><p>We don&rsquo;t manufacture hope. We don&rsquo;t talk ourselves into it. God fills us as we trust Him, by His Spirit.</p>",
    notes: null,
  },
  {
    position: 10,
    html: imageSlide(H, 10, "You can’t give away a hope you haven’t received."),
    outline_html: "<p><strong>You can&rsquo;t give away a hope you haven&rsquo;t received.</strong></p><p>The hope that you can give to others is the hope that lives in you. So you can only give what you have.</p><p>Then Paul says, &ldquo;so that you may overflow.&rdquo; God doesn&rsquo;t fill us to the brim and stop. <strong>The overflow is what lands on the people around us.</strong></p><p><strong>We can help others see what their circumstances have made difficult to see.</strong></p>",
    notes: null,
  },
  {
    position: 11,
    html: imageSlide(H, 11, "Give the gift of hope: 1 Recognize. 2 Remind. 3 Walk alongside."),
    outline_html: "<p><strong>Give the gift of hope</strong></p><p><strong>1. Recognize</strong> — Train yourself to notice God&rsquo;s goodness rather than allowing difficulties to occupy your entire field of vision.</p><p><strong>2. Remind</strong> — Remind yourself and others of God&rsquo;s promises. Speak words that strengthen rather than discourage.</p><p><strong>3. Walk alongside</strong> — Sometimes the greatest gift of hope is helping someone know they don&rsquo;t have to face their darkness alone.</p><p><strong>Video callback:</strong> Remember the pictures at the start? Kids around the bonfire at sunset. Twila opening her gift at the ladies&rsquo; Christmas party at Dana&rsquo;s house. Our young people sitting with the residents at the nursing home. <strong>That&rsquo;s walk alongside.</strong> Someone sitting beside someone else.</p>",
    notes: null,
  },
  {
    position: 12,
    html: imageSlide(H, 12, "Never underestimate what one person sitting beside you can do."),
    outline_html: "<p><strong>Never underestimate what one person sitting beside you can do.</strong> I know, because one person did that for me.</p><p><strong>Closing – Look for the Star</strong></p><p><em>My story, Mr. Hunt (tell it, don&rsquo;t read it):</em> 5th grade band &middot; I wanted the drums &middot; he had no drummer &middot; &ldquo;You can do this.&rdquo; &middot; took a special interest, cared, supported &middot; The Little Drummer Boy before a big crowd &middot; he left &middot; high school parade: his bigger school&rsquo;s band, he noticed us, proud in his eyes.</p><p><strong>He lit a fire in me. He became the star I looked to.</strong></p><p>And at that parade, out of all those bands, he noticed us. Mr. Hunt was a noticer.</p><p><strong>We can be that for each other.</strong></p><p><em>What would it take for Jesus to convince you that you can wake up every morning with hope?</em><br><em>So much hope that it overflows, and you can&rsquo;t help but be contagious.</em></p><p><em>Skip if long:</em><br>&bull; We&rsquo;re a lot like the shepherds.<br>&bull; We&rsquo;ve heard about a Savior and a God who loves his people.<br>&bull; But those promises can feel distant and out of reach.<br>&bull; It&rsquo;s easy to drift into life&rsquo;s routines and forget about God&hellip;<br>&bull; &hellip;until a tragedy makes us dust off the Bible, pray a new prayer, and get reacquainted with Him.</p><p><strong>Mr. Hunt was a light for one fifth-grader. Jesus is the Star for every dark night.</strong></p><p><em>Have you ever stood in a dark room? A dark day? Maybe even a dark life?</em></p><p>You don&rsquo;t have the answers. You don&rsquo;t know how to fix the relationship, how to make ends meet, how you&rsquo;ll survive one more week. <strong>That&rsquo;s the time to look for the Star.</strong></p>",
    notes: null,
  },
  {
    position: 13,
    html: imageSlide(H, 13, "Our dark nights have a Star. A star shines over the stable in Bethlehem."),
    outline_html: "<p><em>Most lights down. Dark Bethlehem slide with the star.</em></p><p>&bull; Bethlehem reminds us that darkness does not have the final word.<br>&bull; God has not promised that we will never experience another dark night. He has given us someone who will walk through those nights with us.</p><p><strong>Our dark nights have a Star.</strong></p><p><em>&ldquo;Let&rsquo;s sing it together.&rdquo; Silent Night, verses 1 and 4. Lights stay down.</em></p>",
    notes: null,
  },
];

// Gifts Worth Giving, Lesson 3 deck — Joe's 25 audience slides (Dec 27), in order.
const R = "the-gift-of-remembrance";
const theGiftOfRemembranceSlides: SeedSlideInput[] = [
  {
    position: 1,
    html: imageSlide(R, 1, "The Gift of Remembrance: Yesterday’s Faithfulness, Tomorrow’s Courage."),
    notes: null,
  },
  {
    position: 2,
    html: imageSlide(R, 2, "God does not teach us to remember so that we can live in the past. He teaches us to remember so that we can live more faithfully in the future."),
    notes: null,
  },
  {
    position: 3,
    html: imageSlide(R, 3, "He gave His people ways to remember: Passover, Exodus 12:14. Ebenezer, 1 Samuel 7:12. Twelve stones, Joshua 4:6–7. The Lord’s Supper, Luke 22:19."),
    notes: null,
  },
  {
    position: 4,
    html: imageSlide(R, 4, "1 Corinthians 11:26: For whenever you eat this bread and drink this cup, you proclaim the Lord’s death until he comes."),
    notes: null,
  },
  {
    position: 5,
    html: imageSlide(R, 5, "Deuteronomy 8:2: Remember how the Lord your God led you all the way. Deuteronomy 8:14: You will forget the Lord your God. Deuteronomy 8:18: But remember the Lord your God."),
    notes: null,
  },
  {
    position: 6,
    html: imageSlide(R, 6, "1 Samuel 17:37: The Lord who rescued me from the paw of the lion and the paw of the bear will rescue me from the hand of this Philistine."),
    notes: null,
  },
  {
    position: 7,
    html: imageSlide(R, 7, "Psalm 78:11: They forgot what he had done, the wonders he had shown them. Psalm 78:22: They did not believe in God or trust in his deliverance."),
    notes: null,
  },
  {
    position: 8,
    html: imageSlide(R, 8, "Remembering God’s faithfulness yesterday gives us courage to trust Him tomorrow."),
    notes: null,
  },
  {
    position: 9,
    html: imageSlide(R, 9, "Where did we see God working this past year?"),
    notes: null,
  },
  {
    position: 10,
    html: imageSlide(R, 10, "Every year has weight."),
    notes: null,
  },
  {
    position: 11,
    html: imageSlide(R, 11, "Hebrews 12:1: Let us lay aside every weight, and the sin which so easily ensnares us, and let us run with endurance the race that is set before us. (NKJV)"),
    notes: null,
  },
  {
    position: 12,
    html: imageSlide(R, 12, "1 Corinthians 10:6: Now these things occurred as examples to keep us from setting our hearts on evil things as they did. 1 Corinthians 10:11: These things happened to them as examples and were written down as warnings for us."),
    notes: null,
  },
  {
    position: 13,
    html: imageSlide(R, 13, "We do not have to carry the pain of every experience into the future, but we should carry its wisdom."),
    notes: null,
  },
  {
    position: 14,
    html: imageSlide(R, 14, "Putting something behind us doesn’t mean it never mattered. It means something else matters more."),
    notes: null,
  },
  {
    position: 15,
    html: imageSlide(R, 15, "Philippians 3:13–14: But one thing I do: Forgetting what is behind and straining toward what is ahead, I press on toward the goal."),
    notes: null,
  },
  {
    position: 16,
    html: imageSlide(R, 16, "Joshua 4:21–22: What do these stones mean? Tell them, Israel crossed the Jordan on dry ground. Joshua 4:24: He did this so that all the peoples of the earth might know that the hand of the Lord is powerful."),
    notes: null,
  },
  {
    position: 17,
    html: imageSlide(R, 17, "Psalm 145:4: One generation commends your works to another; they tell of your mighty acts."),
    notes: null,
  },
  {
    position: 18,
    html: imageSlide(R, 18, "Sometimes the greatest gift for a discouraged person is to remind them of what they already know but have forgotten."),
    notes: null,
  },
  {
    position: 19,
    html: imageSlide(R, 19, "What your brain looks for."),
    notes: null,
  },
  {
    position: 20,
    html: imageSlide(R, 20, "What we call to mind trains our eyes for what comes next."),
    notes: null,
  },
  {
    position: 21,
    html: imageSlide(R, 21, "Romans 12:2: Be transformed by the renewing of your mind. Romans 15:13: Overflow with hope by the power of the Holy Spirit."),
    notes: null,
  },
  {
    position: 22,
    html: imageSlide(R, 22, "Lamentations 3:21: Yet this I call to mind and therefore I have hope. Lamentations 3:22–23: His compassions never fail. They are new every morning; great is your faithfulness."),
    notes: null,
  },
  {
    position: 23,
    html: imageSlide(R, 23, "Much of what we take into 2027 is a choice."),
    notes: null,
  },
  {
    position: 24,
    html: imageSlide(R, 24, "1. What do I need to remember? 2. What do I need to leave behind? 3. Who do I need to help remember?"),
    notes: null,
  },
  {
    position: 25,
    html: imageSlide(R, 25, "We cannot change the year behind us, but what we choose to remember from it can change the year ahead of us."),
    notes: null,
  },
];

function buildDeck(
  id: string,
  slug: string,
  title: string,
  sermonSlug: string | null,
  slides: SeedSlideInput[],
  backgrounds: Deck["backgrounds"] = {},
): SeedDeckWithNotes {
  const normalized: SlideWithNotes[] = slides.map((s) => ({
    position: s.position,
    html: s.html,
    outline_html: s.outline_html ?? null,
    bg: s.bg ?? null,
    notes: s.notes,
  }));
  return {
    id,
    slug,
    title,
    sermon_slug: sermonSlug,
    backgrounds,
    slides: normalized.map(({ notes: _n, ...slide }) => slide),
    slidesWithNotes: normalized,
  };
}

export const seedDecks: SeedDeckWithNotes[] = [
  buildDeck("seed-deck-1", "the-hard-truth", "The Hard Truth About the Kingdom", "the-hard-truth-about-the-kingdom", hardTruthSlides),
  buildDeck("seed-deck-2", "the-bag-of-seeds", "The Bag of Seeds", "the-bag-of-seeds", bagOfSeedsSlides),
  buildDeck("seed-deck-3", "open-water-faith", "Open Water Faith", null, openWaterFaithSlides, {
    shore: { video: "/sermons/open-water-faith/bg/shore.mp4" },
    open: { video: "/sermons/open-water-faith/bg/open.mp4" },
  }),
  buildDeck("seed-deck-4", "the-obvious", "The Obvious", null, theObviousSlides),
  buildDeck("seed-deck-5", "knowledge", "Knowledge", null, theKnowledgeSlides),
  buildDeck("seed-deck-6", "the-jesus-test", "The Jesus Test", "the-jesus-test", theJesusTestSlides),
  buildDeck("seed-deck-7", "ask-better-questions", "Ask Better Questions", "ask-better-questions", askBetterQuestionsSlides),
  buildDeck("seed-deck-8", "with-all-his-might", "With All His Might", "with-all-his-might", withAllHisMightSlides),
  buildDeck("seed-deck-18", "the-gift-of-remembrance", "The Gift of Remembrance", "the-gift-of-remembrance", theGiftOfRemembranceSlides),
  buildDeck("seed-deck-17", "the-gift-of-hope", "The Gift of Hope", "the-gift-of-hope", theGiftOfHopeSlides),
  buildDeck("seed-deck-16", "the-gift-of-perspective", "The Gift of Perspective", "the-gift-of-perspective", theGiftOfPerspectiveSlides),
  buildDeck("seed-deck-15", "the-family-business", "The Family Business", "the-family-business", theFamilyBusinessSlides),
  buildDeck("seed-deck-14", "thankful-to-be-his", "Thankful to Be His", "thankful-to-be-his", thankfulToBeHisSlides),
  buildDeck("seed-deck-13", "learning-to-love-like-family", "Learning to Love Like Family", "learning-to-love-like-family", learningToLoveLikeFamilySlides),
  buildDeck("seed-deck-12", "a-place-to-belong", "A Place to Belong", "a-place-to-belong", aPlaceToBelongSlides),
  buildDeck("seed-deck-11", "the-father-who-never-gave-up", "The Father Who Never Gave Up", "the-father-who-never-gave-up", theFatherWhoNeverGaveUpSlides),
  buildDeck("seed-deck-10", "hope-for-the-family", "Hope For The Family", "hope-for-the-family", hopeForTheFamilySlides),
  buildDeck("seed-deck-9", "make-room-for-a-new-life", "Make Room for a New Life", "make-room-for-a-new-life", makeRoomForANewLifeSlides),
];

export function findSeedDeck(slug: string): Deck | null {
  const found = seedDecks.find((d) => d.slug === slug);
  if (!found) return null;
  const { slidesWithNotes: _n, ...deck } = found;
  return deck;
}

/** Presenter-only material per slide: notes and the preaching outline. Never sent to the public. */
export function seedDeckNotes(
  slug: string,
): { position: number; notes: string | null; outline_html: string | null }[] | null {
  const found = seedDecks.find((d) => d.slug === slug);
  if (!found) return null;
  return found.slidesWithNotes.map((s) => ({ position: s.position, notes: s.notes, outline_html: s.outline_html ?? null }));
}

export const seedDeckState: DeckState = {
  current_slide: 1,
  is_live: false,
  is_blank: false,
};

export function seedSermonList(): Sermon[] {
  return seedSermons.map(({ points: _p, speaker: _s, deck_slug: _d, ...sermon }) => sermon);
}
