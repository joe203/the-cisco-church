/**
 * Church details — the single source of truth for static site content.
 *
 * ────────────────────────────────────────────────────────────────────
 * TODO(Joe): every value marked TODO below is a PLACEHOLDER. Confirm
 * before launch. Values that are null are simply omitted from the UI,
 * so filling them in lights the feature up with no code change.
 * ────────────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Cisco Church of Christ",
  shortName: "The Cisco Church",
  town: "Cisco, Texas",
  domain: "theciscochurch.org",

  // New schedule approved 2026-11-03: no more Sunday evening service;
  // Wednesday keeps its 5:30 start while the format is redesigned.
  services: [
    {
      day: "Sunday",
      label: "Coffee and conversation",
      time: "9:30 AM",
      note: "Bible study over a cup, and time to just be together.",
    },
    {
      day: "Sunday",
      label: "Praise and worship",
      time: "10:30 AM",
      note: "The heart of our week.",
    },
    {
      day: "Wednesday",
      label: "Wednesday night",
      time: "5:30 PM",
      note: "Family, food, and a night built around our kids. Something new is taking shape.",
    },
  ],

  /** The single line used in the hero strip and footer. */
  serviceLine: "Sundays at 10:30 AM",

  address: "1701 Avenue N, Cisco, TX 76437" as string | null,
  addressFallback: "Cisco, Texas 76437",

  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Cisco+Church+of+Christ,+1701+Avenue+N,+Cisco,+TX+76437",

  phone: "(254) 442-1450" as string | null,
  // Email confirmed from the printed bulletin (2026-10-01).
  // TODO(Joe): remaining contact details — null values are omitted from the UI.
  email: "ciscochurchofchrist@outlook.com" as string | null,
  youtubeChannel: null as string | null,
  facebook: null as string | null,

  /**
   * Standing details printed on every bulletin — they change rarely, so they
   * live here rather than in the weekly editor. Source: Oct 4, 2026 bulletin.
   */
  weeklyMeetings: [
    {
      day: "Sunday",
      items: [
        { label: "Coffee and Conversation", time: "9:30 AM" },
        { label: "Praise and Worship", time: "10:30 AM" },
      ],
    },
    { day: "Monday", items: [{ label: "Ladies Bible Study", time: "4:30 PM" }] },
    {
      day: "Wednesday",
      items: [
        { label: "Youth Activity", time: "5:00 PM" },
        { label: "Fellowship Meal", time: "5:30 PM" },
        { label: "Bible Class", time: "6:00 PM" },
      ],
    },
  ],
  people: {
    preacher: "Joe Cabrera",
    elders: ["Allen Masters", "Lee Lewis"],
    secretary: "Cyndi Kitchens",
  },
} as const;

/**
 * Sundays someone other than Preacher Joe brings the lesson. In the week
 * before, the guest's lesson takes over the homepage spotlight (Joe's next
 * lesson waits); at `handoffAt` on that Sunday (Cisco time) the spotlight
 * moves on by itself. The church assistant knows too.
 */
export type GuestSunday = {
  date: string;
  name: string;
  /** The lesson's title, when the guest has one. */
  title: string | null;
  /** Their title slide, in public/. */
  artwork_url: string | null;
  /** The series the lesson belongs to (its slug), if any. */
  series: string | null;
  /** One or two plain sentences for visitors. */
  note: string;
  /** A short, warm introduction. */
  bio: string | null;
  /** "14:00" — when the homepage moves on to the next lesson that Sunday. */
  handoffAt: string;
};

export const guestSundays: GuestSunday[] = [
  {
    date: "2026-12-13",
    name: "Landon Thompson",
    title: "The Gift of Presence",
    artwork_url: "/sermons/the-gift-of-presence/title-slide.jpg",
    series: "gifts-worth-giving",
    note: "We’re delighted to welcome Landon back to Cisco to bring the message on December 13 while Joe and Tessa are out of town. Please join us for what will be a wonderful message.",
    bio: "Landon used to call this church home — he was a member here, and a very active one. He lives in Dallas now, and we’re glad to have him back with us to bring the lesson.",
    handoffAt: "14:00",
  },
];

export function mapLabel(): string {
  return site.address ?? site.addressFallback;
}
