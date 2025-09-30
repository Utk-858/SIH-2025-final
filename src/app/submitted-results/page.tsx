import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { submittedResultsData } from '@/lib/submitted-results-data';
import type { SubmissionStatus } from '@/lib/types';
import { format } from 'date-fns';
import { CheckCircle2, AlertTriangle, XCircle, ChevronRight, FileText } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Heatmap } from '@/components/heatmap';

const statusIcons: { [key in SubmissionStatus]: React.ReactNode } = {
  Verified: <CheckCircle2 className="h-5 w-5 text-green-500" />,
  'Under Review': <AlertTriangle className="h-5 w-5 text-yellow-500" />,
  Flagged: <XCircle className="h-5 w-5 text-destructive" />,
};

const statusColors: { [key in SubmissionStatus]: string } = {
    Verified: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
    'Under Review': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
    Flagged: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
};


export default function SubmittedResultsPage() {
  return (
    <main className="py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6 space-y-12">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Submitted Results</h1>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Review your past assessments, track your progress, and view detailed performance analysis.
            </p>
          </div>
        </div>

        <Tabs defaultValue="my-results">
          <div className="flex justify-center">
            <TabsList>
              <TabsTrigger value="my-results">My Results</TabsTrigger>
              <TabsTrigger value="all-results" disabled>All Results (Officials)</TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="my-results" className="mt-8">
            <Card>
              <CardHeader>
                <CardTitle>My Assessment History</CardTitle>
                <CardDescription>A log of all your submitted assessments.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Test</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Performance</TableHead>
                      <TableHead className="text-center">Status</TableHead>
                      <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {submittedResultsData.map((result) => (
                      <TableRow key={result.id}>
                        <TableCell className="font-medium">{result.testName}</TableCell>
                        <TableCell>{format(new Date(result.date), 'PPP')}</TableCell>
                        <TableCell>{result.performanceSummary}</TableCell>
                        <TableCell className="text-center">
                          <Badge className={`capitalize ${statusColors[result.status]}`}>
                            {result.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button asChild variant="ghost" size="icon">
                            <Link href={`/submitted-results/${result.id}`}>
                              <ChevronRight className="h-4 w-4" />
                            </Link>
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="all-results">
            {/* Officials view would go here, maybe with a heatmap and regional filters */}
          </TabsContent>
        </Tabs>
         <Card className="bg-muted/40">
          <CardHeader>
              <CardTitle>Activity Summary</CardTitle>
              <CardDescription>This week: 1,234 assessments submitted across India.</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="text-center text-muted-foreground p-8">
                Regional activity heatmap coming soon...
             </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
