import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ThelskiBot',
  description: 'Kelly\'s site — coming soon!',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
