/**
 * The password-protected areas. Each has its own password, cookie and folder
 * under private/, so signing in to one never opens the other. Safe to import
 * anywhere: holds no secrets.
 */
export const AREAS = {
  elders: { path: "/elders", title: "Elders", heading: "For our elders", note: "Only the elders can open this page." },
  leadership: {
    path: "/leadership",
    title: "Leadership",
    heading: "For our leaders",
    note: "Only our church leaders can open this page.",
  },
} as const;

export type Area = keyof typeof AREAS;
