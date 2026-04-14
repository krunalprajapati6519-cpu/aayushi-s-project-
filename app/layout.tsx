import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Jewellery Showcase | Next.js Clone',
  description: 'Elegant jewellery storefront inspired by curated designs',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
