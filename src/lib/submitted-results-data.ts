import type { SubmittedResult } from './types';

export const submittedResultsData: SubmittedResult[] = [
  {
    id: 'res-001',
    testName: 'Vertical Jump',
    testSlug: 'vertical-jump',
    date: '2024-07-30T10:00:00Z',
    performanceSummary: 'Jump Height: 48 cm',
    status: 'Verified',
    details: {
      metrics: [
        { label: 'Jump Height', value: '48 cm' },
        { label: 'Airtime', value: '0.71s' },
      ],
      qualityScore: 95,
      verificationStatus: 'Verified',
      feedback: {
        comparison: 'Above Average',
        aiTip: 'Excellent explosive power. Try to incorporate plyometric box jumps to push your limits further.',
      },
      integrityHash: 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2',
    },
  },
  {
    id: 'res-002',
    testName: 'Sit-ups',
    testSlug: 'sit-ups',
    date: '2024-07-29T15:30:00Z',
    performanceSummary: 'Correct Reps: 45',
    status: 'Under Review',
    details: {
      metrics: [
        { label: 'Total Reps', value: 50 },
        { label: 'Correct Reps', value: 45 },
        { label: 'Incorrect Reps', value: 5 },
      ],
      qualityScore: 90,
      verificationStatus: 'Ambiguous',
      verificationReason: 'Minor form inconsistencies detected in later reps.',
      feedback: {
        comparison: 'Average',
        aiTip: 'Good stamina. Focus on maintaining a consistent pace and form throughout the entire set.',
      },
      integrityHash: 'b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3',
    },
  },
  {
    id: 'res-003',
    testName: 'Shuttle Run',
    testSlug: 'shuttle-run',
    date: '2024-07-28T09:00:00Z',
    performanceSummary: 'Total Time: 10.2s',
    status: 'Flagged',
    details: {
      metrics: [
        { label: 'Total Time', value: '10.2s' },
        { label: 'Lap 1', value: '5.1s' },
        { label: 'Lap 2', value: '5.1s' },
      ],
      qualityScore: 75,
      verificationStatus: 'Flagged',
      verificationReason: 'Replay detected: Frame timing suggests the video was not an original recording.',
      feedback: {
        comparison: 'Needs Improvement',
        aiTip: 'Ensure you perform the test in a single, continuous recording to ensure data integrity.',
      },
      integrityHash: 'c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4',
    },
  },
  {
    id: 'res-004',
    testName: 'Endurance Run',
    testSlug: 'endurance-run',
    date: '2024-07-27T18:00:00Z',
    performanceSummary: 'Distance: 5 km',
    status: 'Verified',
    details: {
      metrics: [
        { label: 'Distance', value: '5 km' },
        { label: 'Pace', value: '5:30 min/km' },
        { label: 'Duration', value: '27m 30s' },
      ],
      qualityScore: 98,
      verificationStatus: 'Verified',
      feedback: {
        comparison: 'Above Average',
        aiTip: 'Excellent pacing. Consider interval training to improve your top speed.',
      },
      integrityHash: 'd4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5',
    },
  },
];
