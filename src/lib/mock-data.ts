import type { HeatmapData, LeaderboardEntry, UserProgress } from './types';

export const heatmapData: HeatmapData[] = [
  { region: 'Maharashtra', assessmentsSubmitted: 1250, assessmentsVerified: 1200, flagged: 50, lastSync: '2024-07-29 14:30', avgCompletionTime: '08:45', avgQualityScore: 92 },
  { region: 'Uttar Pradesh', assessmentsSubmitted: 1100, assessmentsVerified: 1050, flagged: 45, lastSync: '2024-07-29 13:55', avgCompletionTime: '09:15', avgQualityScore: 88 },
  { region: 'Kerala', assessmentsSubmitted: 980, assessmentsVerified: 970, flagged: 10, lastSync: '2024-07-29 15:00', avgCompletionTime: '07:30', avgQualityScore: 98 },
  { region: 'Punjab', assessmentsSubmitted: 950, assessmentsVerified: 900, flagged: 30, lastSync: '2024-07-29 11:20', avgCompletionTime: '08:55', avgQualityScore: 91 },
  { region: 'West Bengal', assessmentsSubmitted: 870, assessmentsVerified: 850, flagged: 20, lastSync: '2024-07-29 16:10', avgCompletionTime: '09:30', avgQualityScore: 89 },
  { region: 'Tamil Nadu', assessmentsSubmitted: 820, assessmentsVerified: 810, flagged: 5, lastSync: '2024-07-29 14:45', avgCompletionTime: '08:10', avgQualityScore: 95 },
  { region: 'Haryana', assessmentsSubmitted: 1350, assessmentsVerified: 1300, flagged: 40, lastSync: '2024-07-29 10:00', avgCompletionTime: '07:50', avgQualityScore: 96 },
];

export const leaderboardData: LeaderboardEntry[] = [
  { rank: 1, id: '101', name: 'Aarav Sharma', sport: 'Athletics', age: 16, gender: 'Male', score: 98.5, region: 'Haryana' },
  { rank: 2, id: '102', name: 'Priya Patel', sport: 'Gymnastics', age: 14, gender: 'Female', score: 97.2, region: 'Maharashtra' },
  { rank: 3, id: '103', name: 'Rohan Singh', sport: 'Boxing', age: 18, gender: 'Male', score: 96.8, region: 'Punjab' },
  { rank: 4, id: '104', name: 'Anika Nair', sport: 'Swimming', age: 15, gender: 'Female', score: 95.9, region: 'Kerala' },
  { rank: 5, id: '105', name: 'Vikram Reddy', sport: 'Athletics', age: 17, gender: 'Male', score: 95.1, region: 'Tamil Nadu' },
  { rank: 6, id: '106', name: 'Ishaan Gupta', sport: 'Swimming', age: 16, gender: 'Male', score: 94.8, region: 'Uttar Pradesh' },
  { rank: 7, id: '107', name: 'Saanvi Das', sport: 'Gymnastics', age: 13, gender: 'Female', score: 94.5, region: 'West Bengal' },
  { rank: 8, id: '108', name: 'Kabir Khan', sport: 'Boxing', age: 17, gender: 'Male', score: 93.9, region: 'Maharashtra' },
  { rank: 9, id: '109', name: 'Diya Kumar', sport: 'Athletics', age: 15, gender: 'Female', score: 93.2, region: 'Haryana' },
  { rank: 10, id: '110', name: 'Arjun Menon', sport: 'Swimming', age: 18, gender: 'Male', score: 92.7, region: 'Kerala' },
];

export const userProgressData: UserProgress = {
  totalPoints: 1240,
  level: 5,
  pointsToNextLevel: 1500,
  currentStreak: 7,
  streakBonus: 140,
  weeklyProgress: 80, // percentage
  dailyChallenges: [
    { id: 'dc-01', title: 'Vertical Jump Practice', description: 'Complete 10 vertical jumps.', points: 50, isCompleted: true, icon: 'ArrowUpFromDot' },
    { id: 'dc-02', title: 'Core Crusher', description: 'Do 20 sit-ups in 1 min.', points: 50, isCompleted: true, icon: 'PersonStanding' },
    { id: 'dc-03', title: 'Speed Burst', description: 'Run a shuttle run in under 15s.', points: 100, isCompleted: false, icon: 'MoveRight' },
    { id: 'dc-04', title: 'Morning Run', description: 'Run 1 km in under 6 min.', points: 100, isCompleted: false, icon: 'Footprints' },
  ],
  badges: [
    { id: 'b-01', name: 'Bronze Jumper', description: 'Achieve a 30cm vertical jump.', points: 100, icon: 'Award', isUnlocked: true },
    { id: 'b-02', name: 'Silver Jumper', description: 'Achieve a 45cm vertical jump.', points: 200, icon: 'Award', isUnlocked: true },
    { id: 'b-03', name: 'Gold Jumper', description: 'Achieve a 60cm vertical jump.', points: 500, icon: 'Award', isUnlocked: false },
    { id: 'b-04', name: 'Core Foundation', description: 'Complete 30 sit-ups.', points: 100, icon: 'Award', isUnlocked: true },
    { id: 'b-05', name: 'Agility Master', description: 'Complete shuttle run under 11s.', points: 200, icon: 'Award', isUnlocked: false },
  ],
  pointsHistory: [
    { date: '2024-07-24', points: 150 },
    { date: '2024-07-25', points: 180 },
    { date: '2024-07-26', points: 160 },
    { date: '2024-07-27', points: 200 },
    { date: '2024-07-28', points: 210 },
    { date: '2024-07-29', points: 240 },
    { date: '2024-07-30', points: 100 },
  ],
};
