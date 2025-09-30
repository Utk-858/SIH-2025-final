export interface HeatmapData {
  region: string;
  assessmentsSubmitted: number;
  assessmentsVerified: number;
  flagged: number;
  lastSync: string;
  avgCompletionTime: string; // "mm:ss"
  avgQualityScore: number; // 0-100
}

export interface LeaderboardEntry {
  rank: number;
  id: string;
  name: string;
  sport: 'Athletics' | 'Swimming' | 'Gymnastics' | 'Boxing';
  age: number;
  gender: 'Male' | 'Female';
  score: number;
  region: string;
}

export interface Assessment {
  name:string;
  description: string;
  icon: string;
  slug: string;
  instructions: string;
  enabled: boolean;
}

export type SubmissionStatus = 'Verified' | 'Under Review' | 'Flagged';

export interface SubmittedResult {
  id: string;
  testName: string;
  testSlug: string;
  date: string;
  performanceSummary: string;
  status: SubmissionStatus;
  details: {
    metrics: { label: string; value: string | number }[];
    qualityScore: number;
    verificationStatus: 'Verified' | 'Ambiguous' | 'Flagged';
    verificationReason?: string;
    feedback: {
      comparison: string;
      aiTip: string;
    };
    integrityHash: string;
  };
}

export interface DailyChallenge {
  id: string;
  title: string;
  description: string;
  points: number;
  isCompleted: boolean;
  icon: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  points: number;
  icon: string;
  isUnlocked: boolean;
}

export interface UserProgress {
  totalPoints: number;
  level: number;
  pointsToNextLevel: number;
  currentStreak: number;
  streakBonus: number;
  weeklyProgress: number;
  dailyChallenges: DailyChallenge[];
  badges: Badge[];
  pointsHistory: { date: string; points: number }[];
}
