import Link from 'next/link';
import * as LucideIcons from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { assessments } from '@/lib/assessment-data';
import type { Assessment } from '@/lib/types';
import { ArrowRight } from 'lucide-react';

const Icon = ({ name, className }: { name: string; className: string }) => {
  const LucideIcon = (LucideIcons as any)[name];
  if (!LucideIcon) {
    return <LucideIcons.HelpCircle className={className} />;
  }
  return <LucideIcon className={className} />;
};

export default function AssessmentPage() {
  return (
    <main className="py-12 md:py-16">
      <div className="container px-4 md:px-6 space-y-8">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Available Assessments</h1>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Select a test to begin the assessment process.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {assessments.map((test: Assessment) => (
            <Card key={test.slug} className="flex flex-col">
              <CardHeader className="p-4">
                <div className="flex justify-center mb-3">
                  <Icon name={test.icon} className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-center text-base">{test.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow p-4 pt-0">
                <CardDescription className="text-center text-xs sm:text-sm">{test.description}</CardDescription>
              </CardContent>
              <CardFooter className="p-2">
                <Button asChild className="w-full" size="sm">
                  <Link href={`/assessment/${test.slug}`}>Start Test <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
}
