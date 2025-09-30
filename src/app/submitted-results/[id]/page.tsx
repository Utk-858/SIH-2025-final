import Link from 'next/link';
import { submittedResultsData } from '@/lib/submitted-results-data';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Bot, Check, Download, RefreshCw, ShieldCheck, ShieldX } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const PerformanceMetric = ({ label, value }: { label: string; value: string | number }) => (
  <div className="flex justify-between items-center py-2">
    <p className="text-sm text-muted-foreground">{label}</p>
    <p className="font-semibold">{value}</p>
  </div>
);

const VerificationStatus = ({ status, reason }: { status: 'Verified' | 'Ambiguous' | 'Flagged'; reason?: string }) => {
  const statusConfig = {
    Verified: { icon: <ShieldCheck className="text-green-500" />, text: 'text-green-500', label: 'Verified' },
    Ambiguous: { icon: <ShieldCheck className="text-yellow-500" />, text: 'text-yellow-500', label: 'Ambiguous' },
    Flagged: { icon: <ShieldX className="text-destructive" />, text: 'text-destructive', label: 'Flagged' },
  };
  const { icon, text, label } = statusConfig[status];

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        {icon}
        <p className={`font-semibold ${text}`}>{label}</p>
      </div>
      {reason && <p className="text-sm text-muted-foreground">{reason}</p>}
    </div>
  );
};


export default function ResultDetailPage({ params }: { params: { id: string } }) {
  const result = submittedResultsData.find(r => r.id === params.id);

  if (!result) {
    return (
      <div className="container mx-auto px-4 py-8 text-center min-h-[60vh] flex flex-col justify-center items-center">
        <h1 className="text-2xl font-bold">Result not found</h1>
        <Button asChild variant="link" className="mt-4">
          <Link href="/submitted-results"><ArrowLeft className="mr-2 h-4 w-4" />Back to Results</Link>
        </Button>
      </div>
    );
  }

  const { details } = result;

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
       <div className="mb-6">
        <Button asChild variant="outline">
          <Link href="/submitted-results"><ArrowLeft className="mr-2 h-4 w-4" />Back to All Results</Link>
        </Button>
      </div>
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-3xl font-bold font-headline">{result.testName}</CardTitle>
          <CardDescription>Submitted on {new Date(result.date).toLocaleString()}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Raw Scores */}
            <Card>
              <CardHeader><CardTitle>Performance Metrics</CardTitle></CardHeader>
              <CardContent className="divide-y">
                {details.metrics.map(metric => (
                  <PerformanceMetric key={metric.label} label={metric.label} value={metric.value} />
                ))}
              </CardContent>
            </Card>
            
            {/* Quality & Verification */}
            <Card>
              <CardHeader><CardTitle>AI Analysis & Verification</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                 <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">Form Accuracy</p>
                  <div className="flex items-center gap-2">
                    <Progress value={details.qualityScore} className="h-3" />
                    <span className="font-bold text-lg">{details.qualityScore}/100</span>
                  </div>
                </div>
                <Separator />
                <div className="space-y-2">
                   <p className="text-sm font-medium text-muted-foreground">Cheat Detection Result</p>
                   <VerificationStatus status={details.verificationStatus} reason={details.verificationReason} />
                </div>
              </CardContent>
            </Card>
            
            {/* Instant Feedback */}
            <Card className="md:col-span-2">
              <CardHeader><CardTitle>Feedback & Insights</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                 <div className="flex items-center gap-2">
                    <Badge>{details.feedback.comparison}</Badge>
                    <p className="text-muted-foreground">Compared to age/gender benchmarks.</p>
                </div>
                <Alert>
                  <Bot className="h-4 w-4" />
                  <AlertTitle>AI Coaching Tip</AlertTitle>
                  <AlertDescription>{details.feedback.aiTip}</AlertDescription>
                </Alert>
              </CardContent>
            </Card>

             {/* Data Integrity */}
            <Card className="md:col-span-2">
              <CardHeader><CardTitle>Data Integrity</CardTitle></CardHeader>
              <CardContent>
                 <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                    {result.status !== 'Flagged' ? <Check className="h-5 w-5 text-green-500" /> : <ShieldX className="h-5 w-5 text-destructive" />}
                    <div>
                        <p className="font-semibold">{result.status !== 'Flagged' ? 'Data Valid' : 'Potential Alteration'}</p>
                        <p className="text-xs text-muted-foreground truncate">Integrity Hash: {details.integrityHash}</p>
                    </div>
                 </div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
        <CardFooter className="flex-wrap gap-2 justify-end pt-6">
            {result.status === 'Flagged' && <Button variant="secondary">Request Review</Button>}
            <Button variant="outline"><Download className="mr-2"/>Export as PDF</Button>
            <Button asChild>
                <Link href={`/assessment/${result.testSlug}`}><RefreshCw className="mr-2"/>Retry Test</Link>
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
