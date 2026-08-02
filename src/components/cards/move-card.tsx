'use client';

import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { formatDuration } from '@/lib/utils';
import type { TaiChiMove } from '@/types';
import { Card } from '@/components/ui/card';
import { DifficultyBadge } from '@/components/ui/badge';
import { Clock, Heart } from '@/components/ui/icon';

interface MoveCardProps {
  move: TaiChiMove;
  isFavorite?: boolean;
  onToggleFavorite?: (moveId: string) => void;
  className?: string;
}

export function MoveCard({
  move,
  isFavorite = false,
  onToggleFavorite,
  className,
}: MoveCardProps) {
  return (
    <Link href={`/library/moves/${move.id}`}>
      <Card
        hoverable
        className={cn('group overflow-hidden', className)}
      >
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={move.thumbnailUrl}
            alt={move.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          
          {/* Duration badge */}
          <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-black/70 px-2 py-1 rounded text-xs text-white">
            <Clock className="h-3 w-3" />
            {formatDuration(move.durationSeconds)}
          </div>

          {/* Favorite button */}
          {onToggleFavorite && (
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onToggleFavorite(move.id);
              }}
              className={cn(
                'absolute top-2 right-2 p-2 rounded-full',
                'bg-black/50 hover:bg-black/70 transition-colors',
                isFavorite ? 'text-rose-500' : 'text-white/70 hover:text-white'
              )}
              aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Heart className={cn('h-4 w-4', isFavorite && 'fill-current')} />
            </button>
          )}

          {/* Chinese name watermark */}
          {move.chineseName && (
            <span 
              className="absolute top-2 left-2 text-4xl font-serif text-white/20 select-none pointer-events-none"
              aria-hidden="true"
            >
              {move.chineseName}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-4 space-y-2">
          <h3 className="font-semibold text-text-primary dark:text-text-primary-dark line-clamp-1">
            {move.name}
          </h3>
          
          <p className="text-sm text-text-secondary dark:text-text-secondary-dark line-clamp-2">
            {move.description}
          </p>

          <div className="flex items-center gap-2 pt-1">
            <DifficultyBadge difficulty={move.difficulty} />
          </div>
        </div>
      </Card>
    </Link>
  );
}

// Compact horizontal version for lists
export function MoveCardCompact({
  move,
  isFavorite = false,
  onToggleFavorite,
  isActive = false,
  className,
}: MoveCardProps & { isActive?: boolean }) {
  return (
    <Link
      href={`/library/moves/${move.id}`}
      className={cn(
        'flex items-center gap-3 p-3 rounded-xl',
        'border border-border dark:border-border-dark',
        'transition-all duration-200',
        'hover:bg-surface-1 dark:hover:bg-surface-1-dark',
        isActive && 'bg-jade/10 border-jade',
        className
      )}
    >
      {/* Thumbnail */}
      <div className="relative w-20 aspect-video rounded-lg overflow-hidden flex-shrink-0">
        <Image
          src={move.thumbnailUrl}
          alt={move.name}
          fill
          className="object-cover"
          sizes="80px"
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-text-primary dark:text-text-primary-dark truncate">
          {move.name}
        </h4>
        <div className="flex items-center gap-2 text-sm text-text-secondary dark:text-text-secondary-dark">
          <span>{formatDuration(move.durationSeconds)}</span>
          <span>•</span>
          <span className="capitalize">{move.difficulty}</span>
        </div>
      </div>

      {/* Favorite button */}
      {onToggleFavorite && (
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleFavorite(move.id);
          }}
          className={cn(
            'p-2 rounded-full',
            'hover:bg-surface-2 dark:hover:bg-surface-2-dark',
            isFavorite ? 'text-rose-500' : 'text-text-muted dark:text-text-muted-dark'
          )}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart className={cn('h-4 w-4', isFavorite && 'fill-current')} />
        </button>
      )}
    </Link>
  );
}
