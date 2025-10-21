'use client';

import { useEffect } from 'react';

export default function ErrorComponent({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div style={{ padding: 16 }}>
      <h2>Something went wrong</h2>
      <p>We encountered an error. Please try again.</p>
      <button onClick={() => reset()} type='button'>Try again</button>
    </div>
  );
}
