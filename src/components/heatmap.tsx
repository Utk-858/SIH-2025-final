'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { CalendarIcon } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { heatmapData } from '@/lib/mock-data';
import type { HeatmapData } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Heatmap() {
  const [data, setData] = useState<HeatmapData[]>(heatmapData);
  const [date, setDate] = useState<Date | undefined>();
  const mapImage = PlaceHolderImages.find(p => p.id === "heatmap-map-1");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Regional Heatmaps</CardTitle>
        <CardDescription>Visualize talent density, completion rates, and data quality across India.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-wrap gap-4 items-center">
            <Select>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by Test Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="vertical-jump">Vertical Jump</SelectItem>
                <SelectItem value="sit-ups">Sit-ups</SelectItem>
                <SelectItem value="shuttle-run">Shuttle Run</SelectItem>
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
                <SelectValue placeholder="Filter by Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="verified">Verified</SelectItem>
                <SelectItem value="flagged">Flagged</SelectItem>
              </SelectContent>
            </Select>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className="w-full sm:w-[240px] justify-start text-left font-normal"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : <span>Pick a date range</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-lg border overflow-hidden">
              {mapImage && (
                  <Image
                    src={mapImage.imageUrl}
                    width={800}
                    height={600}
                    alt={mapImage.description}
                    data-ai-hint={mapImage.imageHint}
                    className="object-cover w-full h-full"
                  />
              )}
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Region</TableHead>
                    <TableHead className="text-right">Submitted</TableHead>
                    <TableHead className="text-right">Verified</TableHead>
                    <TableHead className="text-right">Flagged</TableHead>
                    <TableHead className="text-right">Quality</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.map((row) => (
                    <TableRow key={row.region} className="hover:bg-muted/50">
                      <TableCell className="font-medium">{row.region}</TableCell>
                      <TableCell className="text-right">{row.assessmentsSubmitted}</TableCell>
                      <TableCell className="text-right">{row.assessmentsVerified}</TableCell>
                      <TableCell className="text-right text-destructive">{row.flagged}</TableCell>
                      <TableCell className="text-right">{row.avgQualityScore}%</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
