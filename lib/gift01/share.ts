// "We Want to Hear From You" (Handout 03, /gift01?part=share). Shared by the
// form and its route so the choices can't drift apart.

export const SHARE_KINDS = [
  "A question or concern",
  "An idea or suggestion",
  "Something I would like to understand better",
  "A word of encouragement",
] as const;

export const CONVERSATION = {
  yes: "Yes, I would appreciate a conversation.",
  no: "Not at this time.",
} as const;

export const SHARE_LIMITS = { name: 120, message: 5000, contact: 200 } as const;
