"use client";
import { Localized } from "@/components/interactive/language";

import { Printer } from "lucide-react";
export function PrintButton() {
  return (
    <Localized>
      <button
        className="button button-primary print-button"
        onClick={() => window.print()}
      >
        <Printer size={16} aria-hidden="true" />
        Print / Save as PDF
      </button>
    </Localized>
  );
}
