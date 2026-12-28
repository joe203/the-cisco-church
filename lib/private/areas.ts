/**
 * The password-protected areas. Each has its own password, cookie and folder
 * under private/, so signing in to one never opens the other. Safe to import
 * anywhere: holds no secrets.
 */
export const AREAS = {
  elders: { path: "/elders", title: "Elders", heading: "For our elders", note: "Prepared for the elders of The Cisco Church, and intended only for them." },
  leadership: {
    path: "/leadership",
    title: "Leadership",
    heading: "For our leaders",
    note: "Prepared for the leaders of The Cisco Church, and intended only for them.",
  },
} as const;

export type Area = keyof typeof AREAS;
