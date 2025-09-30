'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Badge } from '@/components/ui/badge';
import { leaderboardData } from '@/lib/mock-data';
import type { LeaderboardEntry } from '@/lib/types';
import { Trophy } from 'lucide-react';

export function Leaderboard() {
  const [data, setData] = useState<LeaderboardEntry[]>(leaderboardData);

  const getTrophyColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'text-yellow-500';
      case 2:
        return 'text-gray-400';
      case 3:
        return 'text-amber-600';
      default:
        return 'text-muted-foreground';
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Regional Leaderboards</CardTitle>
        <CardDescription>Top performers across various sports, age groups, and regions.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row flex-wrap gap-2 items-center mb-6">
          <Select>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Filter by Sport" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="athletics">Athletics</SelectItem>
              <SelectItem value="swimming">Swimming</SelectItem>
              <SelectItem value="gymnastics">Gymnastics</SelectItem>
              <SelectItem value="boxing">Boxing</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Filter by Age" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="u14">Under 14</SelectItem>
              <SelectItem value="14-18">14-18</SelectItem>
              <SelectItem value="18+">Over 18</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Filter by Gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px] text-center px-2">Rank</TableHead>
                <TableHead>Athlete</TableHead>
                <TableHead>Sport</TableHead>
                <TableHead className="text-right px-2">Score</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((athlete) => (
                <TableRow key={athlete.id}>
                  <TableCell className="font-bold text-base text-center px-2">
                    {athlete.rank <= 3 ? 
                      <Trophy className={`w-5 h-5 inline-block ${getTrophyColor(athlete.rank)}`} /> 
                      : athlete.rank
                    }
                  </TableCell>
                  <TableCell>
                    <Link href={`/athlete/${athlete.id}`} className="font-medium hover:underline text-primary text-sm">
                      {athlete.name}
                    </Link>
                    <div className="text-xs text-muted-foreground">{athlete.region}</div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="text-xs">{athlete.sport}</Badge>
                  </TableCell>
                  <TableCell className="text-right font-semibold px-2">{athlete.score.toFixed(1)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
