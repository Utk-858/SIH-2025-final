import type { Assessment } from './types';

export const assessments: Assessment[] = [
  {
    name: 'Vertical Jump',
    slug: 'vertical-jump',
    description: 'Measure explosive leg power and jump height using an AR overlay.',
    icon: 'ArrowUpFromDot',
    instructions: 'Stand still, then jump as high as you can. The app will measure your vertical leap.',
    enabled: true,
  },
  {
    name: 'Sit-ups',
    slug: 'sit-ups',
    description: 'Count maximum sit-ups in a set time to test core strength.',
    icon: 'PersonStanding',
    instructions: 'Perform as many sit-ups as possible in 60 seconds. Keep your feet on the ground.',
    enabled: true,
  },
  {
    name: 'Shuttle Run',
    slug: 'shuttle-run',
    description: 'Test speed and agility by running between two marked points.',
    icon: 'MoveRight',
    instructions: 'Sprint back and forth between two cones placed 10 meters apart as quickly as you can.',
    enabled: true,
  },
  {
    name: 'Endurance Run',
    slug: 'endurance-run',
    description: 'Measure cardiovascular fitness with a timed long-distance run.',
    icon: 'Footprints',
    instructions: 'Run a distance of 5 kilometers as fast as you can. The app will track your time.',
    enabled: true,
  },
];
