/** The charts a private document can place with a [[chart:name]] line. */
type Base = { title: string; note?: string; source?: string; url?: string };

export type Chart = Base &
  (
    | { type: "tiles"; items: { value: string; label: string }[] }
    | { type: "bars"; items: [label: string, value: number][]; suffix?: string; max?: number; highlight?: number }
    | { type: "stack"; items: [label: string, percent: number][] }
    | { type: "people"; groups: { label: string; count: number; accent?: boolean }[]; key: [string, string] }
    | { type: "line"; unit: string; points: [year: number, value: number][] }
    | { type: "table"; columns: string[]; rows: string[][] }
  );
