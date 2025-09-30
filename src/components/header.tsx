
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { Menu, Swords } from 'lucide-react';
import { useState } from 'react';

export function Header({ containerRef }: { containerRef: React.RefObject<HTMLDivElement> }) {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/assessment', label: 'Assessments' },
    { href: '/insights', label: 'Insights' },
    { href: '/progress', label: 'Progress'},
    { href: '/submitted-results', label: 'Results' },
    { href: '/ai-buddy', label: 'AI Buddy' },
    { href: '/tools', label: 'Tools' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between px-4">
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[300px]" container={containerRef.current}>
             <SheetTitle className="sr-only">Menu</SheetTitle>
            <SheetDescription className="sr-only">
              Main navigation menu
            </SheetDescription>
            <Link
              href="/"
              className="mr-6 flex items-center space-x-2 mb-6"
              onClick={() => setIsSheetOpen(false)}
            >
              <Swords className="h-6 w-6 text-primary" />
              <span className="font-bold font-headline">KhelYatra</span>
            </Link>
            <div className="flex flex-col space-y-4">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setIsSheetOpen(false)}
                  className="transition-colors hover:text-primary text-lg"
                >
                  {label}
                </Link>
              ))}
            </div>
          </SheetContent>
        </Sheet>

        <Link href="/" className="flex items-center space-x-2">
          <Swords className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline text-lg">KhelYatra</span>
        </Link>

        <Button variant="outline" size="sm">
          Login
        </Button>
      </div>
    </header>
  );
}
