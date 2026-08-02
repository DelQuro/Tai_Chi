import type { TaiChiSequence } from '@/types';

// DEMO CONTENT - Replace with licensed Tai Chi content before publishing
// These are placeholder sequences organizing the demo moves

export const sequences: TaiChiSequence[] = [
  {
    id: 'seq-001',
    name: 'Beginner Foundation',
    description: 'Start your Tai Chi journey with the essential foundation movements. This sequence introduces the core postures and principles that all other movements build upon. Perfect for complete beginners with no prior experience.',
    style: 'Beginner',
    totalDurationMinutes: 8,
    difficulty: 'beginner',
    moveIds: ['move-001', 'move-002', 'move-003', 'move-005', 'move-012'],
    coverImageUrl: 'https://images.pexels.com/photos/8436457/pexels-photo-8436457.jpeg?auto=compress&cs=tinysrgb&w=600',
    benefits: [
      'Learn the basic Tai Chi stance',
      'Understand breath coordination',
      'Develop body awareness',
      'Experience moving meditation',
    ],
    isDownloadable: true,
  },
  {
    id: 'seq-002',
    name: 'Morning Energy Flow',
    description: 'A gentle sequence designed to wake up the body and cultivate morning energy. These flowing movements stimulate circulation, loosen joints, and prepare you for the day ahead. Best practiced shortly after waking.',
    style: 'Mixed',
    totalDurationMinutes: 12,
    difficulty: 'beginner',
    moveIds: ['move-001', 'move-009', 'move-004', 'move-002', 'move-003', 'move-012'],
    coverImageUrl: 'https://images.pexels.com/photos/3822621/pexels-photo-3822621.jpeg?auto=compress&cs=tinysrgb&w=600',
    benefits: [
      'Energizes the body gently',
      'Improves morning flexibility',
      'Clears mental fog',
      'Sets a calm tone for the day',
    ],
    isDownloadable: true,
  },
  {
    id: 'seq-003',
    name: 'Yang Style Essentials',
    description: 'The core movements of Yang-style Tai Chi, the most widely practiced style in the world. This sequence covers the essential techniques that form the backbone of the complete Yang 24 Form.',
    style: 'Yang',
    totalDurationMinutes: 18,
    difficulty: 'intermediate',
    moveIds: [
      'move-001',
      'move-002',
      'move-003',
      'move-004',
      'move-005',
      'move-006',
      'move-007',
      'move-008',
      'move-009',
      'move-012',
    ],
    coverImageUrl: 'https://images.pexels.com/photos/8436715/pexels-photo-8436715.jpeg?auto=compress&cs=tinysrgb&w=600',
    benefits: [
      'Master Yang-style fundamentals',
      'Learn the four primary energies',
      'Develop smooth transitions',
      'Build toward complete form',
    ],
    isDownloadable: true,
  },
  {
    id: 'seq-004',
    name: 'Stress Relief Session',
    description: 'Designed specifically for stress reduction and relaxation. This sequence emphasizes slow, meditative movements that calm the nervous system and quiet the mind. Perfect for after a challenging day.',
    style: 'Mixed',
    totalDurationMinutes: 10,
    difficulty: 'beginner',
    moveIds: ['move-001', 'move-009', 'move-005', 'move-003', 'move-012'],
    coverImageUrl: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=600',
    benefits: [
      'Reduces stress and anxiety',
      'Calms the nervous system',
      'Promotes deep relaxation',
      'Improves sleep quality',
    ],
    isDownloadable: true,
  },
  {
    id: 'seq-005',
    name: 'Balance Challenge',
    description: 'Focus on balance and single-leg postures to strengthen your foundation. This intermediate sequence builds proprioception, leg strength, and mental focus through challenging but achievable movements.',
    style: 'Yang',
    totalDurationMinutes: 15,
    difficulty: 'intermediate',
    moveIds: ['move-001', 'move-003', 'move-010', 'move-006', 'move-008', 'move-012'],
    coverImageUrl: 'https://images.pexels.com/photos/8436456/pexels-photo-8436456.jpeg?auto=compress&cs=tinysrgb&w=600',
    benefits: [
      'Dramatically improves balance',
      'Strengthens leg muscles',
      'Enhances body awareness',
      'Builds mental focus',
    ],
    isDownloadable: true,
  },
  {
    id: 'seq-006',
    name: 'Advanced Flow',
    description: 'For experienced practitioners seeking a comprehensive challenge. This sequence includes advanced movements requiring strong balance, coordination, and directional awareness. Not recommended for beginners.',
    style: 'Yang',
    totalDurationMinutes: 25,
    difficulty: 'advanced',
    moveIds: [
      'move-001',
      'move-007',
      'move-008',
      'move-010',
      'move-011',
      'move-006',
      'move-009',
      'move-012',
    ],
    coverImageUrl: 'https://images.pexels.com/photos/8436717/pexels-photo-8436717.jpeg?auto=compress&cs=tinysrgb&w=600',
    benefits: [
      'Challenges experienced practitioners',
      'Develops advanced skills',
      'Builds stamina',
      'Deepens practice',
    ],
    isDownloadable: true,
  },
];

// Helper functions to query sequences
export function getSequenceById(id: string): TaiChiSequence | undefined {
  return sequences.find((seq) => seq.id === id);
}

export function getSequencesByStyle(style: TaiChiSequence['style']): TaiChiSequence[] {
  return sequences.filter((seq) => seq.style === style);
}

export function getSequencesByDifficulty(difficulty: TaiChiSequence['difficulty']): TaiChiSequence[] {
  return sequences.filter((seq) => seq.difficulty === difficulty);
}

export function searchSequences(query: string): TaiChiSequence[] {
  const lowerQuery = query.toLowerCase();
  return sequences.filter(
    (seq) =>
      seq.name.toLowerCase().includes(lowerQuery) ||
      seq.description.toLowerCase().includes(lowerQuery)
  );
}

export function getSequenceTotalDuration(sequence: TaiChiSequence): number {
  return sequence.totalDurationMinutes;
}

export default sequences;
