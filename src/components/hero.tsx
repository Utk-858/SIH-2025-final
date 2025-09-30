import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === "hero-image-1");

  return (
    <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center text-center bg-primary/10">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover object-top"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
      <div className="relative z-10 container px-4 md:px-6 text-white">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline drop-shadow-lg">
            Democratizing Sports Talent Assessment
          </h1>
          <p className="mt-4 text-lg md:text-xl drop-shadow-md">
            SAI TalentScan brings objective, AI-powered evaluations to every corner of India, ensuring no talent goes unnoticed.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="#how-it-works">Learn More <ArrowRight className="ml-2" /></Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="#">Register Your Academy</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
