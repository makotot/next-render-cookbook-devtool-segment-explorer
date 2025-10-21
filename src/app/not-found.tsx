import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{ padding: 16 }}>
      <h2>Page Not Found</h2>
      <p>The page you’re looking for does not exist.</p>
      <Link href="/">Go back home</Link>
    </div>
  );
}
