'use client';

import { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  // Global error must render its own <html> and <body>
  return (
    <html lang="en">
      <body>
        <div style={{ padding: 16 }}>
          <h2>Something went wrong</h2>
          <p>We encountered a global error. Please try again.</p>
          <button onClick={() => reset()} type="button">Try again</button>
        </div>
      </body>
    </html>
  );
}

