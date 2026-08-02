'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { LearningPath } from '@/types';
import { Card } from '@/components/ui/card';
import { Icon, ChevronRight } from '@/components/ui/icon';

interface LearningPathCardProps {
  path: LearningPath;
  progress?: number; // 0-100
  className?: string;
}

export function LearningPathCard({
  path,
  progress = 0,
  className,
}: LearningPathCardProps) {
  const totalSessions = path.totalWeeks * path.sessionsPerWeek;

  return (
    <Link href={`/practice/paths/${path.id}`}>
      <Card
        hoverable
        className={cn('group p-5', className)}
      >
        <div className="flex items-start gap-4">
          {/* Icon */}
          <div className={cn(
            'flex items-center justify-center w-14 h-14 rounded-2xl',
            'bg-jade/10 text-jade',
            'group-hover:bg-jade/20 transition-colors duration-300'
          )}>
            <Icon name={path.iconName} className="h-7 w-7" />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-text-primary dark:text-text-primary-dark">
                  {path.name}
                </h3>
                <p className="text-sm text-jade mt-0.5">
                  {path.tagline}
                </p>
              </div>
              <ChevronRight className="h-5 w-5 text-text-muted dark:text-text-muted-dark group-hover:text-jade transition-colors" />
            </div>

            <p className="mt-2 text-sm text-text-secondary dark:text-text-secondary-dark line-clamp-2">
              {path.description}
            </p>

            {/* Meta info */}
            <div className="mt-3 flex items-center gap-4 text-sm text-text-muted dark:text-text-muted-dark">
              <span>{path.totalWeeks} weeks</span>
              <span>•</span>
              <span>{path.sessionsPerWeek}× per week</span>
              <span>•</span>
              <span>{totalSessions} sessions</span>
            </div>

            {/* Progress bar (if started) */}
            {progress > 0 && (
              <div className="mt-3">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-text-secondary dark:text-text-secondary-dark">Progress</span>
                  <span className="text-jade font-medium">{progress}%</span>
                </div>
                <div className="h-1.5 bg-surface-2 dark:bg-surface-2-dark rounded-full overflow-hidden">
                  <div
                    className="h-full bg-jade rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}

// Featured large version for homepage
export function LearningPathCardFeatured({
  path,
  className,
}: LearningPathCardProps) {
  return (
    <Link href={`/practice/paths/${path.id}`}>
      <Card
        hoverable
        className={cn(
          'group relative overflow-hidden',
          'bg-gradient-to-br from-jade/20 to-jade/5',
          'border-jade/30',
          className
        )}
      >
        {/* Decorative background element */}
        <div 
          className="absolute top-0 right-0 w-32 h-32 opacity-10"
          aria-hidden="true"
        >
          <Icon name={path.iconName} className="w-full h-full" />
        </div>

        <div className="relative p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-jade/20 text-jade">
              <Icon name={path.iconName} className="h-5 w-5" />
            </div>
            <span className="text-xs font-medium text-jade uppercase tracking-wider">
              Recommended
            </span>
          </div>

          <h3 className="text-xl font-semibold text-text-primary dark:text-text-primary-dark">
            {path.name}
          </h3>
          <p className="mt-1 text-jade font-medium">
            {path.tagline}
          </p>
          <p className="mt-3 text-text-secondary dark:text-text-secondary-dark line-clamp-2">
            {path.description}
          </p>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-sm text-text-muted dark:text-text-muted-dark">
              {path.totalWeeks} weeks • {path.sessionsPerWeek}× weekly
            </span>
            <span className="flex items-center gap-1 text-jade font-medium text-sm group-hover:gap-2 transition-all">
              Start now
              <ChevronRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
