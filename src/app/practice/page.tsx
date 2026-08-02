import Link from 'next/link';
import { PageContainer, PageHeader, Section } from '@/components/layout/page-container';
import { LearningPathCard } from '@/components/cards/learning-path-card';
import { SequenceCard } from '@/components/cards/sequence-card';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { learningPaths } from '@/data/learning-paths';
import { sequences } from '@/data/sequences';
import { Play, Clock, Timer } from '@/components/ui/icon';

export const metadata = {
  title: 'Practice',
  description: 'Start your Tai Chi practice session',
};

const sessionDurations = [5, 10, 20, 30];

export default function PracticePage() {
  const quickSequences = sequences.filter(s => s.difficulty === 'beginner').slice(0, 2);

  return (
    <PageContainer>
      <PageHeader
        title="Practice"
        description="Choose a path, sequence, or timed session"
      />

      {/* Timed Session Quick Start */}
      <Section
        title="Quick Session"
        description="Start a timed practice session"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {sessionDurations.map((duration) => (
            <Link key={duration} href={`/practice/session?duration=${duration}`}>
              <Card hoverable className="p-4 text-center">
                <Timer className="h-8 w-8 mx-auto text-jade mb-2" />
                <div className="text-2xl font-bold text-text-primary dark:text-text-primary-dark">
                  {duration}
                </div>
                <div className="text-sm text-text-secondary dark:text-text-secondary-dark">
                  minutes
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      {/* Quick Start */}
      <Section
        title="Quick Start"
        description="Jump into a beginner sequence"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quickSequences.map((sequence) => (
            <SequenceCard key={sequence.id} sequence={sequence} />
          ))}
        </div>
      </Section>

      {/* Learning Paths */}
      <Section
        title="Learning Paths"
        description="Structured programs for your goals"
      >
        <div className="space-y-4">
          {learningPaths.map((path) => (
            <LearningPathCard key={path.id} path={path} />
          ))}
        </div>
      </Section>

      {/* Continue Practice */}
      <Section title="Continue Where You Left Off">
        <Card className="p-6 text-center">
          <Clock className="h-12 w-12 mx-auto text-text-muted dark:text-text-muted-dark mb-3" />
          <h3 className="font-semibold text-text-primary dark:text-text-primary-dark mb-1">
            No practice history yet
          </h3>
          <p className="text-text-secondary dark:text-text-secondary-dark mb-4">
            Start your first session to track your progress
          </p>
          <Link href="/practice/session?duration=10">
            <Button className="gap-2">
              <Play className="h-5 w-5" />
              Start 10-minute Session
            </Button>
          </Link>
        </Card>
      </Section>
    </PageContainer>
  );
}
