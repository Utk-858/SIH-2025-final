import { Heatmap } from '@/components/heatmap';
import { Leaderboard } from '@/components/leaderboard';
import { Separator } from '@/components/ui/separator';

export default function InsightsPage() {
  return (
    <main>
      <section className="py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6 space-y-12">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Data Insights</h1>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Explore regional talent data and performance metrics.
              </p>
            </div>
          </div>
          <div className="space-y-12">
            <Heatmap />
            <Separator />
            <Leaderboard />
          </div>
        </div>
      </section>
    </main>
  );
}
