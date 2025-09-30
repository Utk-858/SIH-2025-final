'use client';
import { assessments } from '@/lib/assessment-data';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft, ArrowRight, Award, Bot, CheckCircle, Shield, ThumbsUp, Video, XCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useEffect, useRef, useState, use } from 'react';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';

type TestState = 'idle' | 'recording' | 'recorded' | 'analyzing' | 'results';

const PerformanceMetric = ({ label, value }: { label: string, value: string | number }) => (
    <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <p className="text-lg font-semibold">{value}</p>
    </div>
);

const VerificationStatus = ({ status, reason }: { status: 'Verified' | 'Ambiguous' | 'Flagged', reason?: string }) => {
    const statusConfig = {
        Verified: { icon: <CheckCircle className="text-green-500" />, text: 'text-green-500' },
        Ambiguous: { icon: <Shield className="text-yellow-500" />, text: 'text-yellow-500' },
        Flagged: { icon: <XCircle className="text-destructive" />, text: 'text-destructive' },
    };
    const { icon, text } = statusConfig[status];

    return (
        <div className="space-y-2">
            <div className="flex items-center gap-2">
                {icon}
                <p className={`font-semibold ${text}`}>{status}</p>
            </div>
            {status === 'Flagged' && reason && <p className="text-sm text-destructive">{reason}</p>}
        </div>
    );
}

export default function TestPage({ params }: { params: { testType: string } }) {
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState(false);
  const [testState, setTestState] = useState<TestState>('idle');
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);

  const test = assessments.find(t => t.slug === use(params).testType);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (testState === 'recording') {
      timer = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
    } else {
      setElapsedTime(0);
    }
    return () => clearInterval(timer);
  }, [testState]);


  useEffect(() => {
    if (testState === 'analyzing') {
      const interval = setInterval(() => {
        setAnalysisProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTestState('results');
            return 100;
          }
          return prev + 10;
        });
      }, 300);
      return () => clearInterval(interval);
    }
  }, [testState]);

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this app.',
        });
      }
    };

    getCameraPermission();
  }, [toast]);


  
  const handleRecordClick = () => {
    if (testState === 'idle') {
        setTestState('recording');
        // Start recording logic here
    } else if (testState === 'recording') {
        setTestState('recorded');
        // Stop recording logic here
    }
  };
  
  const handleRetry = () => {
    setTestState('idle');
    setAnalysisProgress(0);
  }

  const handleSubmit = () => {
    setTestState('analyzing');
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
  };

  if (!test) {
    return (
      <div className="container mx-auto px-4 py-8 text-center min-h-[60vh] flex flex-col justify-center items-center">
        <h1 className="text-2xl font-bold">Assessment not found</h1>
        <Button asChild variant="link" className="mt-4">
          <Link href="/assessment"><ArrowLeft className="mr-2 h-4 w-4" />Back to Assessments</Link>
        </Button>
      </div>
    );
  }

  const renderContent = () => {
    switch (testState) {
        case 'analyzing':
            return (
                <div className="text-center space-y-4 py-12">
                    <Bot className="h-12 w-12 mx-auto animate-bounce text-primary" />
                    <h3 className="text-xl font-semibold">AI is analyzing your performance...</h3>
                    <Progress value={analysisProgress} className="w-full max-w-md mx-auto" />
                    <p className="text-muted-foreground">Extracting keypoints, counting reps, and verifying form.</p>
                </div>
            );
        case 'results':
            return (
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-center font-headline">Your Results</h2>
                    <div className="grid grid-cols-1 gap-6">
                        {/* Performance Metrics */}
                        <Card>
                            <CardHeader><CardTitle>Performance Metrics</CardTitle></CardHeader>
                            <CardContent className="space-y-3">
                                <PerformanceMetric label="Jump Height" value="45 cm" />
                                <PerformanceMetric label="Airtime" value="0.68 s" />
                                <PerformanceMetric label="Total Reps" value="30" />
                                <PerformanceMetric label="Correct Reps" value="28" />
                            </CardContent>
                        </Card>
                         {/* Quality & Verification */}
                        <Card>
                            <CardHeader><CardTitle>Quality & Verification</CardTitle></CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <p className="text-sm font-medium text-muted-foreground">Quality Score</p>
                                    <div className="flex items-center gap-2">
                                        <Progress value={92} className="h-3"/>
                                        <span className="font-bold text-lg">92/100</span>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-sm font-medium text-muted-foreground">Verification Status</p>
                                    <VerificationStatus status="Verified" />
                                </div>
                            </CardContent>
                        </Card>
                        {/* Instant Feedback */}
                        <Card>
                            <CardHeader><CardTitle>Instant Feedback</CardTitle></CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center gap-2">
                                    <ThumbsUp className="h-6 w-6 text-primary" />
                                    <p className="font-semibold text-lg">Above Average!</p>
                                </div>
                                <Alert>
                                    <Bot className="h-4 w-4"/>
                                    <AlertTitle>AI-Powered Tip</AlertTitle>
                                    <AlertDescription>
                                    Focus on explosive leg exercises like box jumps to further improve your vertical power.
                                    </AlertDescription>
                                </Alert>
                            </CardContent>
                        </Card>
                         {/* Gamification */}
                        <Card>
                            <CardHeader><CardTitle>Gamification & Motivation</CardTitle></CardHeader>
                            <CardContent className="space-y-4">
                               <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                                    <Award className="h-10 w-10 text-yellow-500" />
                                    <div>
                                        <p className="font-bold text-lg">Gold Badge Awarded!</p>
                                        <p className="text-sm text-muted-foreground">Exceptional performance.</p>
                                    </div>
                               </div>
                                <Button variant="outline" className="w-full justify-between">
                                    <span>You're ranked #12 in your district</span>
                                    <ArrowRight />
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            );
        default:
             return (
                <div className="space-y-4">
                    <div className="bg-muted rounded-lg p-4">
                        <h3 className="font-semibold mb-2">Instructions:</h3>
                        <p className="text-sm text-muted-foreground">{test.instructions}</p>
                    </div>
                    <div className="w-full aspect-video bg-black rounded-md overflow-hidden relative flex items-center justify-center">
                        <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                        {!hasCameraPermission && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white p-4">
                            <Alert variant="destructive" className="max-w-md">
                                <AlertTitle>Camera Access Required</AlertTitle>
                                <AlertDescription>
                                Please allow camera access to use this feature. You may need to grant permissions in your browser settings.
                                </AlertDescription>
                            </Alert>
                        </div>
                        )}
                        {testState === 'recording' && 
                            <div className="absolute top-4 right-4 flex items-center gap-2 bg-red-600 text-white px-3 py-1 rounded-full">
                                <Video className="h-4 w-4 animate-pulse" />
                                <span>REC</span>
                                <span className="font-mono text-sm">{formatTime(elapsedTime)}</span>
                            </div>
                        }
                    </div>
                </div>
            );
    }
  }


  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="mb-6">
        <Button asChild variant="outline">
          <Link href="/assessment"><ArrowLeft className="mr-2 h-4 w-4" />Back to Assessments</Link>
        </Button>
      </div>
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-3xl font-bold font-headline">{test.name}</CardTitle>
          <CardDescription>{test.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {renderContent()}
          <div className="flex gap-4 justify-end items-center pt-4">
            {testState === 'recorded' && (
              <>
                <Button variant="outline" onClick={handleRetry}>Retry</Button>
                <Button>Save Locally</Button>
                <Button onClick={handleSubmit} className="bg-accent text-accent-foreground hover:bg-accent/90">Submit</Button>
              </>
            )}
             {testState === 'results' && (
              <>
                <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle className="h-5 w-5" />
                    <p className="font-semibold">Submitted successfully</p>
                </div>
                <Button variant="outline" onClick={handleRetry}>Retry</Button>
              </>
            )}
            {testState === 'idle' && (
              <Button onClick={handleRecordClick} disabled={!hasCameraPermission}>Start Recording</Button>
            )}
            {testState === 'recording' && (
               <Button onClick={handleRecordClick} variant="destructive">Stop Recording</Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
