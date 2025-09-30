
'use client';

import type {Metadata} from 'next';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Toaster } from '@/components/ui/toaster';
import { useRef } from 'react';

// This can't be a const, because the component is a client component.
// export const metadata: Metadata = {
//   title: 'KhelYatra Web',
//   description: 'Democratizing Sports Talent Assessment in India',
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <title>KhelYatra Web</title>
        <meta name="description" content="Democratizing Sports Talent Assessment in India" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-muted/40">
        <div ref={containerRef} className="relative flex flex-col min-h-screen max-w-lg mx-auto bg-background border-x shadow-2xl overflow-hidden">
          <Header containerRef={containerRef} />
          <main className="flex-1">{children}</main>
          <Footer />
          <Toaster />
        </div>
      </body>
    </html>
  );
}
