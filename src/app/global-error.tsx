"use client";
import { LanguageProvider, Localized } from "@/components/interactive/language";
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          background: "#0C0D10",
          color: "#E8EAF0",
          padding: "4rem",
          fontFamily: "system-ui",
        }}
      >
        <LanguageProvider>
          <Localized>
            <main>
              <h1>A small interruption.</h1>
              <p>The workspace couldn’t load. Please try again.</p>
              <button
                onClick={reset}
                style={{ padding: "1rem", cursor: "pointer" }}
              >
                Try again
              </button>
            </main>
          </Localized>
        </LanguageProvider>
      </body>
    </html>
  );
}
