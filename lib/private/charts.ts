/** The charts a private document can place with a [[chart:name]] line. */
type Base = { title?: string; note?: string; source?: string; url?: string };

export type Chart = Base &
  (
    | { type: "tiles"; items: { value: string; label: string }[] }
    | { type: "bars"; items: [label: string, value: number][]; suffix?: string; max?: number; highlight?: number }
    | { type: "stack"; items: [label: string, percent: number][] }
    | { type: "people"; groups: { label: string; count: number; accent?: boolean }[]; key: [string, string] }
    | { type: "line"; unit: string; points: [year: number, value: number][] }
    | { type: "table"; columns: string[]; rows: string[][]; /** Cells hold wording, not single numbers. */ wording?: boolean }
    /** Two columns of wording. `even` gives both sides equal weight, for a before-and-after. */
    | { type: "words"; columns?: [string, string]; rows: [string, string][]; even?: boolean }
    /** Steps that lead into each other and back to the first. */
    | { type: "cycle"; steps: [step: string, result: string][] }
    /** Choices side by side, each with a one-line picture and a few labeled points. */
    | { type: "cards"; items: { title: string; lead: string; points: [label: string, text: string][] }[] }
    /** The seasons of a year, each built around one main event. */
    | { type: "year"; seasons: { when: string; focus: string; main: string; date?: string; also: string[] }[] }
  );
