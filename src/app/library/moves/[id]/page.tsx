'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cn } from '@/lib/utils';
import { formatDuration } from '@/lib/utils';
import { getMoveById, moves } from '@/data/moves';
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
  ThumbsUp,
  ThumbsDown,
  Clock,
  Info,
  AlertCircle,
} from '@/components/ui/icon';

interface MovePageProps {
  params: Promise<{ id: string }>;
}

export default function MovePage({ params }: MovePageProps) {
  const { id } = use(params);
  const move = getMoveById(id);
  const [activeTab, setActiveTab] = useState<'description' | 'mistakes' | 'tips'>('description');
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackGiven, setFeedbackGiven] = useState<'clear' | 'unclear' | null>(null);
  const { isPlaying } = useAppStore();

  if (!move) {
    notFound();
  }

  // Find next and previous moves
  const currentIndex = moves.findIndex((m) => m.id === id);
  const prevMove = currentIndex > 0 ? moves[currentIndex - 1] : null;
  const nextMove = currentIndex < moves.length - 1 ? moves[currentIndex + 1] : null;

  const handleVideoEnded = () => {
    // Show feedback prompt after video ends
    setTimeout(() => {
      if (!feedbackGiven) {
        setShowFeedback(true);
      }
    }, 3000);
  };

  const handleFeedback = (rating: 'clear' | 'unclear') => {
    setFeedbackGiven(rating);
    setShowFeedback(false);
    // TODO: Save feedback to database
  };

  return (
    <div className="min-h-screen pb-24 md:pb-8">
      {/* Back button - absolute positioned over video on mobile */}
      <Link
        href="/library/moves"
        className={cn(
          'fixed top-20 left-4 z-30 md:hidden',
          'flex items-center gap-1 px-3 py-1.5 rounded-full',
          'bg-black/50 backdrop-blur-sm text-white text-sm'
        )}
      >
        <ChevronLeft className="h-4 w-4" />
        Back
      </Link>

      {/* Video Player - Full width on mobile */}
      <div className="md:max-w-4xl md:mx-auto md:pt-20 md:px-4">
        <div className="md:hidden">
          <VideoPlayer
            src={move.videoUrl}
            poster={move.thumbnailUrl}
            title={move.name}
            onEnded={handleVideoEnded}
            hasNext={!!nextMove}
            hasPrevious={!!prevMove}
            onNext={nextMove ? () => window.location.href = `/library/moves/${nextMove.id}` : undefined}
            onPrevious={prevMove ? () => window.location.href = `/library/moves/${prevMove.id}` : undefined}
            className="aspect-video"
          />
        </div>
        <div className="hidden md:block pt-4">
          <Link
            href="/library/moves"
            className="inline-flex items-center gap-1 text-text-secondary dark:text-text-secondary-dark hover:text-jade mb-4"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to moves
          </Link>
          <VideoPlayer
            src={move.videoUrl}
            poster={move.thumbnailUrl}
            title={move.name}
            onEnded={handleVideoEnded}
            hasNext={!!nextMove}
            hasPrevious={!!prevMove}
            onNext={nextMove ? () => window.location.href = `/library/moves/${nextMove.id}` : undefined}
            onPrevious={prevMove ? () => window.location.href = `/library/moves/${prevMove.id}` : undefined}
          />
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 pt-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl md:text-3xl font-bold text-text-primary dark:text-text-primary-dark">
                {move.name}
              </h1>
              {move.chineseName && (
                <span className="text-2xl text-text-muted dark:text-text-muted-dark font-serif">
                  {move.chineseName}
                </span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <DifficultyBadge difficulty={move.difficulty} />
              <span className="flex items-center gap-1 text-sm text-text-secondary dark:text-text-secondary-dark">
                <Clock className="h-4 w-4" />
                {formatDuration(move.durationSeconds)}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" aria-label="Add to favorites">
              <Heart className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Download for offline">
              <Download className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Audio Layer */}
        <Card className="p-4 mb-6">
          <AudioLayer isVideoPlaying={isPlaying} />
        </Card>

        {/* Breathing & Focus Cues */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <Card className="p-4 bg-jade/10 border-jade/30">
            <h3 className="text-sm font-medium text-jade mb-2 flex items-center gap-2">
              <span className="text-lg">🌬️</span>
              Breathing Cue
            </h3>
            <p className="text-text-primary dark:text-text-primary-dark">
              {move.breathingCue}
            </p>
          </Card>
          <Card className="p-4 bg-stone/10 border-stone/30">
            <h3 className="text-sm font-medium text-stone mb-2 flex items-center gap-2">
              <span className="text-lg">🧘</span>
              Mental Focus
            </h3>
            <p className="text-text-primary dark:text-text-primary-dark">
              {move.mentalFocusCue}
            </p>
          </Card>
        </div>

        {/* Tabs */}
        <div className="border-b border-border dark:border-border-dark mb-4">
          <div className="flex gap-6">
            <TabButton
              active={activeTab === 'description'}
              onClick={() => setActiveTab('description')}
            >
              <Info className="h-4 w-4" />
              Description
            </TabButton>
            <TabButton
              active={activeTab === 'mistakes'}
              onClick={() => setActiveTab('mistakes')}
            >
              <AlertCircle className="h-4 w-4" />
              Common Mistakes
            </TabButton>
          </div>
        </div>

        {/* Tab content */}
        <div className="animate-fade-in">
          {activeTab === 'description' && (
            <div className="space-y-4">
              <p className="text-text-secondary dark:text-text-secondary-dark leading-relaxed">
                {move.description}
              </p>

              <div>
                <h3 className="font-medium text-text-primary dark:text-text-primary-dark mb-2">
                  Benefits
                </h3>
                <div className="flex flex-wrap gap-2">
                  {move.benefits.map((benefit, index) => (
                    <Badge key={index} variant="outline">
                      {benefit}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-medium text-text-primary dark:text-text-primary-dark mb-2">
                  Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {move.tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/library/moves?tag=${tag}`}
                      className="text-sm text-jade hover:underline"
                    >
                      #{tag}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'mistakes' && (
            <div className="space-y-3">
              {move.commonMistakes.map((mistake, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20"
                >
                  <span className="text-rose-400 mt-0.5">⚠️</span>
                  <p className="text-text-primary dark:text-text-primary-dark">{mistake}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-border dark:border-border-dark">
          {prevMove ? (
            <Link
              href={`/library/moves/${prevMove.id}`}
              className="flex items-center gap-2 text-text-secondary dark:text-text-secondary-dark hover:text-jade transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="text-sm">Previous</span>
              <span className="font-medium text-text-primary dark:text-text-primary-dark">
                {prevMove.name}
              </span>
            </Link>
          ) : (
            <div />
          )}
          {nextMove && (
            <Link
              href={`/library/moves/${nextMove.id}`}
              className="flex items-center gap-2 text-text-secondary dark:text-text-secondary-dark hover:text-jade transition-colors text-right"
            >
              <span className="text-sm">Next</span>
              <span className="font-medium text-text-primary dark:text-text-primary-dark">
                {nextMove.name}
              </span>
              <ChevronLeft className="h-4 w-4 rotate-180" />
            </Link>
          )}
        </div>

        {/* Demo notice */}
        <div className="mt-8 p-4 rounded-xl bg-jade/10 border border-jade/20">
          <p className="text-sm text-text-secondary dark:text-text-secondary-dark">
            <strong className="text-jade">Demo Content:</strong> This video is a placeholder. 
            Replace with licensed Tai Chi content before publishing.
          </p>
        </div>
      </div>

      {/* Feedback prompt */}
      {showFeedback && !feedbackGiven && (
        <div className="fixed bottom-20 md:bottom-8 left-4 right-4 md:left-auto md:right-8 md:w-80 animate-fade-in">
          <Card className="p-4 shadow-xl">
            <p className="text-sm text-text-primary dark:text-text-primary-dark mb-3">
              Was this move clear and easy to follow?
            </p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleFeedback('clear')}
                className="flex-1 gap-2"
              >
                <ThumbsUp className="h-4 w-4" />
                Yes
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleFeedback('unclear')}
                className="flex-1 gap-2"
              >
                <ThumbsDown className="h-4 w-4" />
                No
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex items-center gap-2 pb-3 text-sm font-medium transition-colors border-b-2 -mb-px',
        active
          ? 'text-jade border-jade'
          : 'text-text-secondary dark:text-text-secondary-dark border-transparent hover:text-text-primary dark:hover:text-text-primary-dark'
      )}
    >
      {children}
    </button>
  );
}
