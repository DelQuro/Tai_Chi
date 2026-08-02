import type { LearningPath } from '@/types';

// DEMO CONTENT - Replace with expanded paths before publishing
// Learning paths provide structured progression for different user goals

export const learningPaths: LearningPath[] = [
  {
    id: 'path-001',
    name: 'Complete Beginner',
    tagline: 'Start your Tai Chi journey from zero',
    targetUser: 'Someone with no prior Tai Chi or martial arts experience who wants to learn the fundamentals properly.',
    description: 'This 4-week program introduces you to Tai Chi from the very beginning. You\'ll learn proper stance, breathing, and the foundational movements that all Tai Chi is built upon. By the end, you\'ll be able to perform a simple but complete sequence and understand the core principles of the practice.',
    sequenceIds: ['seq-001', 'seq-002', 'seq-004'],
    totalWeeks: 4,
    sessionsPerWeek: 3,
    iconName: 'Sprout',
  },
  {
    id: 'path-002',
    name: 'Stress Relief',
    tagline: 'Find calm in motion',
    targetUser: 'Anyone experiencing stress, anxiety, or difficulty relaxing who wants a gentle, accessible practice for mental wellness.',
    description: 'Tai Chi is renowned for its stress-reducing benefits. This 3-week program focuses specifically on the most calming, meditative movements. You\'ll learn techniques for quieting the mind, releasing physical tension, and carrying the practice\'s peace into your daily life.',
    sequenceIds: ['seq-004', 'seq-001', 'seq-002'],
    totalWeeks: 3,
    sessionsPerWeek: 4,
    iconName: 'Leaf',
  },
  {
    id: 'path-003',
    name: 'Morning Practice',
    tagline: 'Start each day with intention',
    targetUser: 'Early risers or those who want to establish a morning wellness routine with gentle, energizing movement.',
    description: 'Transform your mornings with this 2-week introduction to morning Tai Chi practice. You\'ll learn a short, effective sequence perfect for the first minutes of your day, along with principles for making practice a sustainable daily habit.',
    sequenceIds: ['seq-002', 'seq-001'],
    totalWeeks: 2,
    sessionsPerWeek: 5,
    iconName: 'Sun',
  },
  {
    id: 'path-004',
    name: 'Yang Style Foundations',
    tagline: 'Master the world\'s most popular Tai Chi style',
    targetUser: 'Students who have completed the beginner program or have equivalent experience and want to deepen their Yang-style practice.',
    description: 'Yang-style is the most widely practiced Tai Chi in the world, known for its slow, expansive movements and health benefits. This 6-week program teaches the essential Yang-style movements in detail, preparing you for the complete 24 Form.',
    sequenceIds: ['seq-001', 'seq-003', 'seq-005', 'seq-006'],
    totalWeeks: 6,
    sessionsPerWeek: 4,
    iconName: 'Mountain',
  },
  {
    id: 'path-005',
    name: 'Balance & Strength',
    tagline: 'Build a stronger foundation',
    targetUser: 'Those who want to improve physical balance and leg strength, or seniors looking for fall prevention through gentle exercise.',
    description: 'Tai Chi is one of the most effective practices for improving balance and preventing falls. This 4-week program progressively challenges your balance and builds leg strength through standing postures and slow, controlled movements.',
    sequenceIds: ['seq-001', 'seq-005', 'seq-003'],
    totalWeeks: 4,
    sessionsPerWeek: 3,
    iconName: 'Anchor',
  },
];

// Helper functions
export function getLearningPathById(id: string): LearningPath | undefined {
  return learningPaths.find((path) => path.id === id);
}

export function getLearningPathsByDuration(maxWeeks: number): LearningPath[] {
  return learningPaths.filter((path) => path.totalWeeks <= maxWeeks);
}

export function getTotalSessionsForPath(path: LearningPath): number {
  return path.totalWeeks * path.sessionsPerWeek;
}

export function getEstimatedPracticeMinutes(path: LearningPath): number {
  // Rough estimate: average 15 minutes per session
  return getTotalSessionsForPath(path) * 15;
}

export default learningPaths;
