"use client";
import { Printer } from "lucide-react";
export function PrintButton() {
  return (
    <button
      className="button button-primary print-button"
      onClick={() => window.print()}
    >
      <Printer size={16} aria-hidden="true" />
      Print / Save as PDF
    </button>
  );
}
