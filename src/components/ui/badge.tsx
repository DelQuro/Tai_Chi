import { type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import type { Difficulty } from '@/types';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'difficulty' | 'outline';
  difficulty?: Difficulty;
}

const difficultyStyles: Record<Difficulty, string> = {
  beginner: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  intermediate: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  advanced: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
};

const difficultyLabels: Record<Difficulty, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

export function Badge({
  className,
  variant = 'default',
  difficulty,
  children,
  ...props
}: BadgeProps) {
  const baseStyles = cn(
    'inline-flex items-center justify-center',
    'px-2.5 py-0.5 rounded-full',
    'text-xs font-medium',
    'border transition-colors duration-200'
  );

  const variantStyles = {
    default: cn(
      'bg-jade/20 text-jade border-jade/30',
      'dark:bg-jade/20 dark:text-jade dark:border-jade/30'
    ),
    difficulty: difficulty ? difficultyStyles[difficulty] : '',
    outline: cn(
      'bg-transparent border-border text-text-secondary',
      'dark:border-border-dark dark:text-text-secondary-dark'
    ),
  };

  return (
    <span
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    >
      {variant === 'difficulty' && difficulty ? difficultyLabels[difficulty] : children}
    </span>
  );
}

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  return <Badge variant="difficulty" difficulty={difficulty} />;
}
