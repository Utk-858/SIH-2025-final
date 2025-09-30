
'use client';

import { userProgressData } from '@/lib/mock-data';
import * as LucideIcons from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Award, CheckCircle, Flame } from 'lucide-react';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

const Icon = ({ name, className }: { name: string; className: string }) => {
  const LucideIcon = (LucideIcons as any)[name];
  if (!LucideIcon) {
    return <LucideIcons.HelpCircle className={className} />;
  }
  return <LucideIcon className={className} />;
};

export default function ProgressPage() {
  const { totalPoints, level, pointsToNextLevel, dailyChallenges, badges, pointsHistory, currentStreak, streakBonus } = userProgressData;
  const progressPercent = (totalPoints / pointsToNextLevel) * 100;

  const chartConfig = {
    points: {
      label: 'Points',
      color: 'hsl(var(--primary))',
    },
  };
  
  return (
    <main className="py-12 md:py-16">
      <div className="container px-4 md:px-6 space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Your Progress</h1>
          <p className="max-w-[900px] mx-auto text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Track your points, challenges, and achievements.
          </p>
        </div>

        {/* Progress Tracker */}
        <Card>
          <CardHeader>
            <CardTitle>Progress Tracker</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <p className="text-4xl font-bold text-primary">{totalPoints} XP</p>
              <p className="text-muted-foreground">Level {level}</p>
            </div>
            <div>
              <Progress value={progressPercent} className="h-3 mb-1" />
              <p className="text-xs text-muted-foreground text-center">
                {totalPoints} / {pointsToNextLevel} XP to next level
              </p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Points Trend (Last 7 Days)</CardTitle>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig} className="h-[200px] w-full">
                        <ResponsiveContainer>
                            <BarChart data={pointsHistory} margin={{ top: 20, right: 20, left: -10, bottom: 0 }}>
                                <CartesianGrid vertical={false} />
                                <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { weekday: 'short' })}/>
                                <YAxis />
                                <Tooltip cursor={false} content={<ChartTooltipContent />} />
                                <Bar dataKey="points" fill="var(--color-points)" radius={4} />
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>
          </CardContent>
        </Card>

        {/* Daily Challenges */}
        <Card>
          <CardHeader>
            <CardTitle>Daily Challenges</CardTitle>
            <CardDescription>Complete these tasks to earn more points.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {dailyChallenges.map(challenge => (
              <Card key={challenge.id} className={`p-4 flex items-center justify-between ${challenge.isCompleted ? 'bg-muted/50' : ''}`}>
                <div className="flex items-center gap-4">
                  <Icon name={challenge.icon} className="w-8 h-8 text-primary" />
                  <div>
                    <p className={`font-semibold ${challenge.isCompleted ? 'line-through' : ''}`}>{challenge.title}</p>
                    <p className="text-sm text-muted-foreground">{challenge.description}</p>
                  </div>
                </div>
                {challenge.isCompleted ? (
                   <div className="flex items-center gap-2 text-green-500">
                    <CheckCircle className="h-6 w-6" />
                    <span className="font-semibold">+{challenge.points} XP</span>
                  </div>
                ) : (
                  <Button size="sm">Start (+{challenge.points} XP)</Button>
                )}
              </Card>
            ))}
          </CardContent>
        </Card>

        {/* Streak Rewards */}
        <Card>
          <CardHeader>
            <CardTitle>Streak Rewards</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center gap-4 p-4 bg-orange-100/50 dark:bg-orange-900/20 rounded-lg">
                <Flame className="h-10 w-10 text-orange-500"/>
                <div>
                    <p className="font-bold text-lg">You're on a {currentStreak}-day streak!</p>
                    <p className="text-sm text-muted-foreground">You've earned an extra <span className="font-bold text-primary">+{streakBonus} XP</span> this week.</p>
                </div>
            </div>
            {/* Future: Add a calendar heatmap here */}
          </CardContent>
        </Card>

        {/* Badges & Achievements */}
        <Card>
          <CardHeader>
            <CardTitle>Badges & Achievements</CardTitle>
            <CardDescription>Your collection of unlocked accomplishments.</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {badges.map(badge => (
              <Card key={badge.id} className={`p-4 flex flex-col items-center justify-center text-center ${!badge.isUnlocked ? 'opacity-40' : ''}`}>
                <Award className={`h-10 w-10 ${badge.isUnlocked ? 'text-yellow-500' : 'text-muted-foreground'}`} />
                <p className="mt-2 font-semibold text-sm">{badge.name}</p>
                {badge.isUnlocked && <p className="text-xs text-primary">+{badge.points} XP</p>}
              </Card>
            ))}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
