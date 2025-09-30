import { leaderboardData } from "@/lib/mock-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AthleteProfilePage({ params }: { params: { id: string } }) {
  const athlete = leaderboardData.find(a => a.id === params.id);

  if (!athlete) {
    return (
      <div className="container mx-auto px-4 py-8 text-center min-h-[60vh] flex flex-col justify-center items-center">
        <h1 className="text-2xl font-bold">Athlete not found</h1>
        <Button asChild variant="link" className="mt-4">
            <Link href="/insights"><ArrowLeft className="mr-2 h-4 w-4" />Back to Leaderboard</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="mb-6">
        <Button asChild variant="outline">
          <Link href="/insights"><ArrowLeft className="mr-2 h-4 w-4" />Back to Leaderboard</Link>
        </Button>
      </div>
      <Card className="max-w-4xl mx-auto">
        <CardHeader className="flex flex-col md:flex-row items-center gap-6 p-6 text-center md:text-left">
            <Avatar className="w-24 h-24 border-4 border-primary">
                <AvatarImage src={`https://i.pravatar.cc/150?u=${athlete.id}`} alt={athlete.name} />
                <AvatarFallback>{athlete.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <div className="space-y-1">
                <h1 className="text-3xl font-bold font-headline">{athlete.name}</h1>
                <p className="text-muted-foreground">{athlete.region}</p>
                <div className="flex justify-center md:justify-start gap-2 pt-2">
                    <Badge variant="secondary">{athlete.sport}</Badge>
                    <Badge variant="secondary">{athlete.age} years</Badge>
                    <Badge variant="secondary">{athlete.gender}</Badge>
                </div>
            </div>
        </CardHeader>
        <CardContent className="p-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Overall Score</CardTitle>
              <CardDescription>Based on standardized tests</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-primary">{athlete.score.toFixed(1)}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>National Rank</CardTitle>
              <CardDescription>In {athlete.sport}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-primary">#{athlete.rank}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Recent Assessments</CardTitle>
              <CardDescription>Performance over time</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">No recent assessments to show.</p>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
}
