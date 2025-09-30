import Link from 'next/link';
import { Swords } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-secondary/50">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <Link href="/" className="flex items-center space-x-2">
              <Swords className="h-6 w-6 text-primary" />
              <span className="font-bold font-headline">KhelYatra</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Democratizing Sports Talent Assessment
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Platform</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-muted-foreground hover:text-primary">How it works</Link></li>
              <li><Link href="/insights" className="text-muted-foreground hover:text-primary">Heatmaps</Link></li>
              <li><Link href="/insights" className="text-muted-foreground hover:text-primary">Leaderboards</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Terms of Service</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Contact</h3>
             <ul className="space-y-2 text-sm">
                <li><Link href="/contact" className="text-muted-foreground hover:text-primary">Contact Us</Link></li>
              </ul>
            <p className="text-sm text-muted-foreground">
              For pilot integration or implementation details, please contact us.
            </p>
            <a href="mailto:khelyatra@your-org.org" className="text-sm font-medium text-primary hover:underline">
              khelyatra@your-org.org
            </a>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} KhelYatra. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
