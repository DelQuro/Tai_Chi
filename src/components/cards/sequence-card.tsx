'use client';

import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { formatDurationMinutes } from '@/lib/utils';
import type { TaiChiSequence } from '@/types';
import { Card } from '@/components/ui/card';
import { DifficultyBadge, Badge } from '@/components/ui/badge';
import { Clock, Layers, Heart, Download } from '@/components/ui/icon';

interface SequenceCardProps {
  sequence: TaiChiSequence;
  isFavorite?: boolean;
  isDownloaded?: boolean;
  onToggleFavorite?: (sequenceId: string) => void;
  className?: string;
}

export function SequenceCard({
  sequence,
  isFavorite = false,
  isDownloaded = false,
  onToggleFavorite,
  className,
}: SequenceCardProps) {
  return (
    <Link href={`/library/sequences/${sequence.id}`}>
      <Card
        hoverable
        className={cn('group overflow-hidden', className)}
      >
        {/* Cover image */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={sequence.coverImageUrl}
            alt={sequence.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Info badges */}
          <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-black/70 px-2 py-1 rounded text-xs text-white">
                <Clock className="h-3 w-3" />
                {formatDurationMinutes(sequence.totalDurationMinutes)}
              </div>
              <div className="flex items-center gap-1 bg-black/70 px-2 py-1 rounded text-xs text-white">
                <Layers className="h-3 w-3" />
                {sequence.moveIds.length} moves
              </div>
            </div>

            {/* Downloaded indicator */}
            {isDownloaded && (
              <div className="bg-jade/90 px-2 py-1 rounded text-xs text-white flex items-center gap-1">
                <Download className="h-3 w-3" />
                Offline
              </div>
            )}
          </div>

          {/* Favorite button */}
          {onToggleFavorite && (
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onToggleFavorite(sequence.id);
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
        </div>

        {/* Content */}
        <div className="p-4 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-text-primary dark:text-text-primary-dark line-clamp-1">
              {sequence.name}
            </h3>
            <Badge variant="outline" className="flex-shrink-0">
              {sequence.style}
            </Badge>
          </div>
          
          <p className="text-sm text-text-secondary dark:text-text-secondary-dark line-clamp-2">
            {sequence.description}
          </p>

          <div className="flex items-center gap-2 pt-1">
            <DifficultyBadge difficulty={sequence.difficulty} />
          </div>

          {/* Benefits preview */}
          <div className="flex flex-wrap gap-1 pt-1">
            {sequence.benefits.slice(0, 2).map((benefit, index) => (
              <span
                key={index}
                className="text-xs text-text-muted dark:text-text-muted-dark"
              >
                {index > 0 && '• '}
                {benefit}
              </span>
            ))}
          </div>
        </div>
      </Card>
    </Link>
  );
}

// Compact horizontal version
export function SequenceCardCompact({
  sequence,
  isActive = false,
  className,
}: { sequence: TaiChiSequence; isActive?: boolean; className?: string }) {
  return (
    <Link
      href={`/library/sequences/${sequence.id}`}
      className={cn(
        'flex items-center gap-3 p-3 rounded-xl',
        'border border-border dark:border-border-dark',
        'transition-all duration-200',
        'hover:bg-surface-1 dark:hover:bg-surface-1-dark',
        isActive && 'bg-jade/10 border-jade',
        className
      )}
    >
      {/* Cover */}
      <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
        <Image
          src={sequence.coverImageUrl}
          alt={sequence.name}
          fill
          className="object-cover"
          sizes="64px"
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-text-primary dark:text-text-primary-dark truncate">
          {sequence.name}
        </h4>
        <div className="flex items-center gap-2 text-sm text-text-secondary dark:text-text-secondary-dark">
          <span>{formatDurationMinutes(sequence.totalDurationMinutes)}</span>
          <span>•</span>
          <span>{sequence.moveIds.length} moves</span>
        </div>
        <DifficultyBadge difficulty={sequence.difficulty} />
      </div>
    </Link>
  );
}
