'use client';

import { use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cn } from '@/lib/utils';
import { getLearningPathById } from '@/data/learning-paths';
import { getSequenceById } from '@/data/sequences';
import { PageContainer } from '@/components/layout/page-container';
import { SequenceCardCompact } from '@/components/cards/sequence-card';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ProgressBar } from '@/components/ui/progress-bar';
import { Icon, ChevronLeft, Play, Clock, Calendar, Check } from '@/components/ui/icon';

interface PathPageProps {
  params: Promise<{ id: string }>;
}

export default function PathPage({ params }: PathPageProps) {
  const { id } = use(params);
  const path = getLearningPathById(id);

  if (!path) {
    notFound();
  }

  const sequences = path.sequenceIds
    .map(seqId => getSequenceById(seqId))
    .filter(Boolean);
  
  const totalSessions = path.totalWeeks * path.sessionsPerWeek;
  const completedSessions = 0; // Would come from user progress
  const progress = (completedSessions / totalSessions) * 100;

  return (
    <PageContainer>
      {/* Back link */}
      <Link
        href="/practice"
        className="inline-flex items-center gap-1 text-text-secondary dark:text-text-secondary-dark hover:text-jade mb-6"
      >
        <ChevronLeft className="h-4 w-4" />
        Back to Practice
      </Link>

      {/* Header */}
      <div className="flex items-start gap-4 mb-6">
        <div className={cn(
          'flex items-center justify-center w-16 h-16 rounded-2xl flex-shrink-0',
          'bg-jade/10 text-jade'
        )}>
          <Icon name={path.iconName} className="h-8 w-8" />
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl md:text-3xl font-bold text-text-primary dark:text-text-primary-dark">
            {path.name}
          </h1>
          <p className="text-jade font-medium">{path.tagline}</p>
        </div>
      </div>

      {/* Progress card */}
      <Card className="p-4 mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-text-secondary dark:text-text-secondary-dark">
            Your Progress
          </span>
          <span className="text-sm font-medium text-jade">
            {completedSessions} / {totalSessions} sessions
          </span>
        </div>
        <ProgressBar value={progress} />
        {completedSessions === 0 && (
          <p className="mt-2 text-sm text-text-muted dark:text-text-muted-dark">
            You haven&apos;t started this path yet. Begin your journey today!
          </p>
        )}
      </Card>

      {/* Overview */}
      <Card className="p-4 mb-6">
        <h2 className="font-semibold text-text-primary dark:text-text-primary-dark mb-3">
          Overview
        </h2>
        <p className="text-text-secondary dark:text-text-secondary-dark mb-4">
          {path.description}
        </p>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="p-3 rounded-lg bg-surface-1 dark:bg-surface-1-dark">
            <Calendar className="h-5 w-5 mx-auto text-jade mb-1" />
            <div className="font-semibold text-text-primary dark:text-text-primary-dark">
              {path.totalWeeks}
            </div>
            <div className="text-xs text-text-muted dark:text-text-muted-dark">weeks</div>
          </div>
          <div className="p-3 rounded-lg bg-surface-1 dark:bg-surface-1-dark">
            <Clock className="h-5 w-5 mx-auto text-jade mb-1" />
            <div className="font-semibold text-text-primary dark:text-text-primary-dark">
              {path.sessionsPerWeek}
            </div>
            <div className="text-xs text-text-muted dark:text-text-muted-dark">per week</div>
          </div>
          <div className="p-3 rounded-lg bg-surface-1 dark:bg-surface-1-dark">
            <Check className="h-5 w-5 mx-auto text-jade mb-1" />
            <div className="font-semibold text-text-primary dark:text-text-primary-dark">
              {totalSessions}
            </div>
            <div className="text-xs text-text-muted dark:text-text-muted-dark">total</div>
          </div>
        </div>
      </Card>

      {/* Who is this for */}
      <Card className="p-4 mb-6">
        <h2 className="font-semibold text-text-primary dark:text-text-primary-dark mb-2">
          Who is this for?
        </h2>
        <p className="text-text-secondary dark:text-text-secondary-dark">
          {path.targetUser}
        </p>
      </Card>

      {/* Sequences in this path */}
      <div className="mb-6">
        <h2 className="font-semibold text-text-primary dark:text-text-primary-dark mb-4">
          Sequences in this Path
        </h2>
        <div className="space-y-3">
          {sequences.map((sequence, index) => {
            if (!sequence) return null;
            const isCompleted = false; // Would come from user progress
            const isCurrent = index === 0 && !isCompleted;

            return (
              <div key={sequence.id} className="relative">
                {/* Connection line */}
                {index < sequences.length - 1 && (
                  <div className="absolute left-[18px] top-[64px] w-0.5 h-[calc(100%-48px)] bg-border dark:bg-border-dark" />
                )}
                
                <div className="flex items-start gap-3">
                  {/* Step indicator */}
                  <div className={cn(
                    'w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-medium',
                    isCompleted
                      ? 'bg-jade text-white'
                      : isCurrent
                        ? 'bg-jade/20 text-jade border-2 border-jade'
                        : 'bg-surface-2 dark:bg-surface-2-dark text-text-muted dark:text-text-muted-dark'
                  )}>
                    {isCompleted ? <Check className="h-4 w-4" /> : index + 1}
                  </div>
                  
                  {/* Sequence card */}
                  <div className="flex-1">
                    <SequenceCardCompact sequence={sequence} isActive={isCurrent} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Start button */}
      <div className="fixed bottom-20 md:bottom-8 left-4 right-4 md:left-auto md:right-4 md:w-80">
        <Link href={`/library/sequences/${sequences[0]?.id}`}>
          <Button size="lg" className="w-full gap-2 shadow-xl">
            <Play className="h-5 w-5" />
            {completedSessions > 0 ? 'Continue' : 'Start'} Path
          </Button>
        </Link>
      </div>
    </PageContainer>
  );
}
