import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-lg',
        'bg-surface-2 dark:bg-surface-2-dark',
        className
      )}
    />
  );
}

export function SkeletonCard() {
  return (
    <div className="rounded-xl border border-border dark:border-border-dark p-4 space-y-3">
      <Skeleton className="h-40 w-full rounded-lg" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-3 w-1/2" />
      <div className="flex gap-2">
        <Skeleton className="h-5 w-16 rounded-full" />
        <Skeleton className="h-5 w-12 rounded-full" />
      </div>
    </div>
  );
}

export function SkeletonVideoPlayer() {
  return (
    <div className="relative aspect-video w-full rounded-xl bg-surface-1 dark:bg-surface-1-dark overflow-hidden">
      <Skeleton className="absolute inset-0" />
      <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
        <Skeleton className="h-10 w-10 rounded-full" />
        <Skeleton className="h-2 flex-1 rounded-full" />
        <Skeleton className="h-6 w-16" />
      </div>
    </div>
  );
}

export function SkeletonMoveDetail() {
  return (
    <div className="space-y-6">
      <SkeletonVideoPlayer />
      <div className="space-y-4 px-4">
        <Skeleton className="h-8 w-2/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-4/6" />
      </div>
    </div>
  );
}
