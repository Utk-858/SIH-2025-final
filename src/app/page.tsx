import Link from 'next/link';
import { ArrowRight, BarChart, Bot, FileCheck, Shield, Flame, CheckCircle, Trophy } from 'lucide-react';
import { HowItWorks } from '@/components/how-it-works';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { userProgressData } from '@/lib/mock-data';

export default function Home() {
  const features = [
    {
      href: '/assessment',
      icon: <Shield className="h-8 w-8 text-primary" />,
      label: 'Assessment',
    },
    {
      href: '/insights',
      icon: <BarChart className="h-8 w-8 text-primary" />,
      label: 'Leaderboard',
    },
    {
      href: '/progress',
      icon: <Trophy className="h-8 w-8 text-primary" />,
      label: 'Progress',
    },
    {
      href: '/submitted-results',
      icon: <FileCheck className="h-8 w-8 text-primary" />,
      label: 'Submitted Results',
    },
  ];

  const todayChallenge = userProgressData.dailyChallenges.find(c => !c.isCompleted);

  return (
    <>
      <section
        id="top"
        className="flex flex-col items-center justify-center text-center py-12 md:py-16 px-4"
      >
        <div className="container">
          <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">
            Welcome to KhelYatra
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-muted-foreground text-base sm:text-lg">
            Democratizing Sports Talent Assessment in India.
          </p>

          {/* Gamification Summary */}
          <Card className="mt-8 text-left">
            <CardHeader>
              <CardTitle>Your Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center gap-4">
                <div className="flex items-center gap-2">
                  <Flame className="h-6 w-6 text-orange-500" />
                  <p><span className="font-bold">{userProgressData.currentStreak}</span>-day streak (+{userProgressData.streakBonus} XP)</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-primary">{userProgressData.totalPoints} XP</p>
                  <p className="text-xs text-muted-foreground">Level {userProgressData.level}</p>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm text-muted-foreground mb-1">
                  <span>Weekly Goal</span>
                  <span>{userProgressData.weeklyProgress}%</span>
                </div>
                <Progress value={userProgressData.weeklyProgress} className="h-2" />
              </div>
              
              {todayChallenge && (
                <Card className="bg-muted/50">
                  <CardContent className="p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
                      <div>
                        <p className="font-semibold">Today's Challenge</p>
                        <p className="text-sm text-muted-foreground">{todayChallenge.description}</p>
                      </div>
                      <Button size="sm" asChild>
                        <Link href="/progress">Complete & Earn {todayChallenge.points} XP <ArrowRight className="ml-2 h-4 w-4"/></Link>
                      </Button>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>

          <div className="mt-8 grid grid-cols-2 gap-4">
            {features.map((feature) => (
              <Link key={feature.label} href={feature.href} className="group">
                <Card className="flex flex-col items-center justify-center p-4 h-full text-center transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1">
                  {feature.icon}
                  <h3 className="mt-3 text-sm font-semibold sm:text-base">{feature.label}</h3>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <HowItWorks />
    </>
  );
}
