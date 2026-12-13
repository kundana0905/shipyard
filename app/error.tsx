"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="status" role="alert">
      <p>Something went wrong loading this page.</p>
      <button type="button" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
