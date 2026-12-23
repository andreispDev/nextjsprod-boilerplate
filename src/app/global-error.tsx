"use client";

import { useEffect } from "react";

// Replaces the root layout when it fails, so global styles are not available.
export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", padding: "2rem" }}>
        <title>Something went wrong</title>
        <h1>Something went wrong</h1>
        <p>The application couldn&apos;t be loaded. Try again in a moment.</p>
        <button type="button" onClick={() => retry()}>
          Try again
        </button>
      </body>
    </html>
  );
}
