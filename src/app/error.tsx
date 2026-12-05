"use client";
import { Localized } from "@/components/interactive/language";

import Link from "next/link";
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Localized>
      <div className="error-page">
        <p className="eyebrow">SYSTEM / SOMETHING WENT WRONG</p>
        <h1>A small interruption.</h1>
        <p>This workspace couldn’t load. Please try again.</p>
        <div className="hero-buttons">
          <button className="button button-primary" onClick={reset}>
            Try again
          </button>
          <Link className="button button-secondary" href="/">
            Return home
          </Link>
        </div>
      </div>
    </Localized>
  );
}
