"use client";

export function PrintDocument() {
  return (
    <button type="button" onClick={() => window.print()} className="btn-teal">
      Print
    </button>
  );
}
