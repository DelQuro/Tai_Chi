'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { cn } from '@/lib/utils';
import { formatDuration, formatDurationMinutes } from '@/lib/utils';
import { getSequenceById } from '@/data/sequences';
import { getMoveById } from '@/data/moves';
import { VideoPlayer } from '@/components/video-player/video-player';
import { AudioLayer } from '@/components/audio-layer/audio-layer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { DifficultyBadge, Badge } from '@/components/ui/badge';
import { useAppStore } from '@/store/app-store';
import {
  ChevronLeft,
  Heart,
  Download,
  Play,
  Clock,
  Layers,
  Check,
} from '@/components/ui/icon';

interface SequencePageProps {
  params: Promise<{ id: string }>;
}

export default function SequencePage({ params }: SequencePageProps) {
  const { id } = use(params);
  const sequence = getSequenceById(id);
  const [currentMoveIndex, setCurrentMoveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const { isPlaying: videoIsPlaying } = useAppStore();

  if (!sequence) {
    notFound();
  }

  const moves = sequence.moveIds.map((moveId) => getMoveById(moveId)).filter(Boolean);
  const currentMove = moves[currentMoveIndex];

  const handleMoveComplete = () => {
    if (currentMoveIndex < moves.length - 1) {
      setCurrentMoveIndex(currentMoveIndex + 1);
    } else {
      setIsPlaying(false);
      // Sequence completed
    }
  };

  const startFromBeginning = () => {
    setCurrentMoveIndex(0);
    setIsPlaying(true);
  };

  return (
    <div className="min-h-screen pb-24 md:pb-8">
      {/* Header */}
      <div className="bg-surface-1 dark:bg-surface-1-dark border-b border-border dark:border-border-dark">
        <div className="max-w-7xl mx-auto px-4 py-6 pt-20">
          <Link
            href="/library/sequences"
            className="inline-flex items-center gap-1 text-text-secondary dark:text-text-secondary-dark hover:text-jade mb-4"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to sequences
          </Link>

          <div className="flex flex-col md:flex-row gap-6">
            {/* Cover image */}
            <div className="relative w-full md:w-64 aspect-[16/10] rounded-xl overflow-hidden flex-shrink-0">
              <Image
                src={sequence.coverImageUrl}
                alt={sequence.name}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-text-primary dark:text-text-primary-dark">
                    {sequence.name}
                  </h1>
                  <div className="flex items-center gap-3 mt-2">
                    <Badge variant="outline">{sequence.style}</Badge>
                    <DifficultyBadge difficulty={sequence.difficulty} />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" aria-label="Add to favorites">
                    <Heart className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" aria-label="Download for offline">
                    <Download className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              <p className="text-text-secondary dark:text-text-secondary-dark mb-4">
                {sequence.description}
              </p>

              <div className="flex items-center gap-6 text-sm text-text-muted dark:text-text-muted-dark mb-4">
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {formatDurationMinutes(sequence.totalDurationMinutes)}
                </span>
                <span className="flex items-center gap-1">
                  <Layers className="h-4 w-4" />
                  {sequence.moveIds.length} moves
                </span>
              </div>

              <Button onClick={startFromBeginning} className="gap-2">
                <Play className="h-5 w-5" />
                Start Sequence
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video player (when playing) */}
            {isPlaying && currentMove && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold text-text-primary dark:text-text-primary-dark">
                    Move {currentMoveIndex + 1} of {moves.length}: {currentMove.name}
                  </h2>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsPlaying(false)}
                  >
                    Exit sequence
                  </Button>
                </div>
                <VideoPlayer
                  src={currentMove.videoUrl}
                  poster={currentMove.thumbnailUrl}
                  title={currentMove.name}
                  onEnded={handleMoveComplete}
                  hasNext={currentMoveIndex < moves.length - 1}
                  hasPrevious={currentMoveIndex > 0}
                  onNext={() => setCurrentMoveIndex(currentMoveIndex + 1)}
                  onPrevious={() => setCurrentMoveIndex(currentMoveIndex - 1)}
                />
                
                {/* Move cues */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="p-4 bg-jade/10 border-jade/30">
                    <h3 className="text-sm font-medium text-jade mb-2">🌬️ Breathing</h3>
                    <p className="text-text-primary dark:text-text-primary-dark text-sm">
                      {currentMove.breathingCue}
                    </p>
                  </Card>
                  <Card className="p-4 bg-stone/10 border-stone/30">
                    <h3 className="text-sm font-medium text-stone mb-2">🧘 Focus</h3>
                    <p className="text-text-primary dark:text-text-primary-dark text-sm">
                      {currentMove.mentalFocusCue}
                    </p>
                  </Card>
                </div>

                {/* Audio layer */}
                <Card className="p-4">
                  <AudioLayer isVideoPlaying={videoIsPlaying} />
                </Card>
              </div>
            )}

            {/* Benefits */}
            {!isPlaying && (
              <Card className="p-4">
                <h2 className="font-semibold text-text-primary dark:text-text-primary-dark mb-3">
                  Benefits
                </h2>
                <div className="flex flex-wrap gap-2">
                  {sequence.benefits.map((benefit, index) => (
                    <Badge key={index} variant="outline">
                      {benefit}
                    </Badge>
                  ))}
                </div>
              </Card>
            )}

            {/* Move list */}
            <div>
              <h2 className="font-semibold text-text-primary dark:text-text-primary-dark mb-4">
                Moves in this Sequence
              </h2>
              <div className="space-y-2">
                {moves.map((move, index) => {
                  if (!move) return null;
                  const isActive = isPlaying && index === currentMoveIndex;
                  const isCompleted = isPlaying && index < currentMoveIndex;

                  return (
                    <button
                      key={move.id}
                      onClick={() => {
                        if (isPlaying) {
                          setCurrentMoveIndex(index);
                        }
                      }}
                      className={cn(
                        'w-full flex items-center gap-3 p-3 rounded-xl',
                        'border transition-all duration-200 text-left',
                        isActive
                          ? 'bg-jade/10 border-jade'
                          : 'border-border dark:border-border-dark hover:border-jade/50'
                      )}
                    >
                      {/* Index / Status */}
                      <div className={cn(
                        'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium',
                        isCompleted
                          ? 'bg-jade text-white'
                          : isActive
                            ? 'bg-jade/20 text-jade'
                            : 'bg-surface-2 dark:bg-surface-2-dark text-text-muted dark:text-text-muted-dark'
                      )}>
                        {isCompleted ? <Check className="h-4 w-4" /> : index + 1}
                      </div>

                      {/* Thumbnail */}
                      <div className="relative w-16 aspect-video rounded-lg overflow-hidden flex-shrink-0">
                        <Image
                          src={move.thumbnailUrl}
                          alt={move.name}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-text-primary dark:text-text-primary-dark truncate">
                          {move.name}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-text-secondary dark:text-text-secondary-dark">
                          <span>{formatDuration(move.durationSeconds)}</span>
                          <span>•</span>
                          <span className="capitalize">{move.difficulty}</span>
                        </div>
                      </div>

                      {/* Play indicator */}
                      {isActive && (
                        <div className="w-8 h-8 rounded-full bg-jade flex items-center justify-center">
                          <Play className="h-4 w-4 text-white ml-0.5" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Quick actions */}
            <Card className="p-4 space-y-3">
              <Button onClick={startFromBeginning} className="w-full gap-2">
                <Play className="h-5 w-5" />
                {isPlaying ? 'Restart' : 'Start'} Sequence
              </Button>
              <Button variant="outline" className="w-full gap-2">
                <Download className="h-5 w-5" />
                Download for Offline
              </Button>
            </Card>

            {/* Demo notice */}
            <Card className="p-4 bg-jade/10 border-jade/20">
              <p className="text-sm text-text-secondary dark:text-text-secondary-dark">
                <strong className="text-jade">Demo Content:</strong> Videos are placeholders. 
                Replace with licensed content before publishing.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
