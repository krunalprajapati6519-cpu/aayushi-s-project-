import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Aayushi Jewelry | Next.js Clone',
  description: 'Elegant jewellery storefront inspired by Aayushi',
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
