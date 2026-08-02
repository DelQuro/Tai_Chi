import Link from 'next/link';
import { PageContainer, PageHeader, Section } from '@/components/layout/page-container';
import { MoveCard } from '@/components/cards/move-card';
import { SequenceCard } from '@/components/cards/sequence-card';
import { moves } from '@/data/moves';
import { sequences } from '@/data/sequences';
import { ChevronRight } from '@/components/ui/icon';

export const metadata = {
  title: 'Library',
  description: 'Browse Tai Chi moves and sequences',
};

export default function LibraryPage() {
  const beginnerMoves = moves.filter((m) => m.difficulty === 'beginner').slice(0, 4);
  const featuredSequences = sequences.slice(0, 3);

  return (
    <PageContainer>
      <PageHeader
        title="Library"
        description="Explore Tai Chi moves and sequences"
      />

      {/* Quick links */}
      <div className="flex gap-3 mb-8 overflow-x-auto pb-2 scrollbar-hide">
        <Link
          href="/library/moves"
          className="flex-shrink-0 px-4 py-2 rounded-full bg-jade text-white font-medium text-sm"
        >
          All Moves
        </Link>
        <Link
          href="/library/sequences"
          className="flex-shrink-0 px-4 py-2 rounded-full bg-surface-1 dark:bg-surface-1-dark border border-border dark:border-border-dark text-text-secondary dark:text-text-secondary-dark font-medium text-sm hover:border-jade transition-colors"
        >
          All Sequences
        </Link>
        <Link
          href="/library/moves?difficulty=beginner"
          className="flex-shrink-0 px-4 py-2 rounded-full bg-surface-1 dark:bg-surface-1-dark border border-border dark:border-border-dark text-text-secondary dark:text-text-secondary-dark font-medium text-sm hover:border-jade transition-colors"
        >
          Beginner
        </Link>
        <Link
          href="/library/moves?difficulty=intermediate"
          className="flex-shrink-0 px-4 py-2 rounded-full bg-surface-1 dark:bg-surface-1-dark border border-border dark:border-border-dark text-text-secondary dark:text-text-secondary-dark font-medium text-sm hover:border-jade transition-colors"
        >
          Intermediate
        </Link>
        <Link
          href="/library/moves?difficulty=advanced"
          className="flex-shrink-0 px-4 py-2 rounded-full bg-surface-1 dark:bg-surface-1-dark border border-border dark:border-border-dark text-text-secondary dark:text-text-secondary-dark font-medium text-sm hover:border-jade transition-colors"
        >
          Advanced
        </Link>
      </div>

      {/* Featured Sequences */}
      <Section
        title="Sequences"
        description="Guided collections of movements"
        action={
          <Link href="/library/sequences" className="text-jade text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">
            View all <ChevronRight className="h-4 w-4" />
          </Link>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredSequences.map((sequence) => (
            <SequenceCard key={sequence.id} sequence={sequence} />
          ))}
        </div>
      </Section>

      {/* Beginner Moves */}
      <Section
        title="Start with the Basics"
        description="Essential moves for beginners"
        action={
          <Link href="/library/moves?difficulty=beginner" className="text-jade text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">
            View all <ChevronRight className="h-4 w-4" />
          </Link>
        }
      >
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {beginnerMoves.map((move) => (
            <MoveCard key={move.id} move={move} />
          ))}
        </div>
      </Section>

      {/* All Moves Preview */}
      <Section
        title="All Moves"
        description={`${moves.length} movements to learn`}
        action={
          <Link href="/library/moves" className="text-jade text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">
            View all <ChevronRight className="h-4 w-4" />
          </Link>
        }
      >
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {moves.slice(0, 8).map((move) => (
            <MoveCard key={move.id} move={move} />
          ))}
        </div>
      </Section>
    </PageContainer>
  );
}
