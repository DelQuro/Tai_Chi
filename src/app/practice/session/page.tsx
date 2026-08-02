'use client';

import { useState, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { formatDuration } from '@/lib/utils';
import { sequences } from '@/data/sequences';
import { getMoveById } from '@/data/moves';
import { VideoPlayer } from '@/components/video-player/video-player';
import { AudioLayer } from '@/components/audio-layer/audio-layer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ProgressRing } from '@/components/ui/progress-bar';
import { useAppStore, useSessionTimerStore } from '@/store/app-store';
import {
  ChevronLeft,
  Play,
  Pause,
  RotateCcw,
  Check,
  X,
} from '@/components/ui/icon';

function SessionContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const durationParam = searchParams.get('duration');
  const sequenceParam = searchParams.get('sequence');

  const targetDuration = durationParam ? parseInt(durationParam) : 10;

  // Get a sequence (default to first beginner sequence)
  const sequence = sequenceParam 
    ? sequences.find(s => s.id === sequenceParam)
    : sequences.find(s => s.difficulty === 'beginner') || sequences[0];

  const moves = sequence?.moveIds.map(id => getMoveById(id)).filter(Boolean) || [];

  const [currentMoveIndex, setCurrentMoveIndex] = useState(0);
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [isSessionComplete, setIsSessionComplete] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  
  const { isPlaying: videoIsPlaying } = useAppStore();
  
  const {
    elapsedSeconds,
    startSession,
    pauseSession,
    resumeSession,
    stopSession,
    tick,
    reset,
  } = useSessionTimerStore();

  const currentMove = moves[currentMoveIndex];
  const targetSeconds = targetDuration * 60;
  const progress = (elapsedSeconds / targetSeconds) * 100;

  // Timer tick
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isSessionActive && !isPaused) {
      interval = setInterval(() => {
        tick();
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isSessionActive, isPaused, tick]);

  // Check if session complete
  useEffect(() => {
    if (elapsedSeconds >= targetSeconds && isSessionActive) {
      setIsSessionComplete(true);
      setIsSessionActive(false);
      stopSession();
    }
  }, [elapsedSeconds, targetSeconds, isSessionActive, stopSession]);

  const handleStart = useCallback(() => {
    startSession(targetDuration);
    setIsSessionActive(true);
    setIsPaused(false);
    setIsSessionComplete(false);
    setCurrentMoveIndex(0);
  }, [startSession, targetDuration]);

  const handlePause = useCallback(() => {
    setIsPaused(true);
    pauseSession();
  }, [pauseSession]);

  const handleResume = useCallback(() => {
    setIsPaused(false);
    resumeSession();
  }, [resumeSession]);

  const handleStop = useCallback(() => {
    setIsSessionActive(false);
    stopSession();
    reset();
  }, [stopSession, reset]);

  const handleMoveComplete = useCallback(() => {
    if (currentMoveIndex < moves.length - 1) {
      setCurrentMoveIndex(prev => prev + 1);
    } else {
      // Loop back to first move
      setCurrentMoveIndex(0);
    }
  }, [currentMoveIndex, moves.length]);

  const handleRestart = useCallback(() => {
    reset();
    handleStart();
  }, [reset, handleStart]);

  // Session complete screen
  if (isSessionComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8 text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-jade/20 flex items-center justify-center">
            <Check className="h-10 w-10 text-jade" />
          </div>
          <h1 className="text-2xl font-bold text-text-primary dark:text-text-primary-dark mb-2">
            Session Complete!
          </h1>
          <p className="text-text-secondary dark:text-text-secondary-dark mb-6">
            You practiced for {targetDuration} minutes. Great work maintaining your practice!
          </p>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 rounded-lg bg-surface-1 dark:bg-surface-1-dark">
              <div className="text-2xl font-bold text-jade">{targetDuration}</div>
              <div className="text-sm text-text-muted dark:text-text-muted-dark">minutes</div>
            </div>
            <div className="p-4 rounded-lg bg-surface-1 dark:bg-surface-1-dark">
              <div className="text-2xl font-bold text-jade">{currentMoveIndex + 1}</div>
              <div className="text-sm text-text-muted dark:text-text-muted-dark">moves practiced</div>
            </div>
          </div>

          <div className="space-y-3">
            <Button onClick={handleRestart} className="w-full gap-2">
              <RotateCcw className="h-5 w-5" />
              Practice Again
            </Button>
            <Link href="/practice" className="block">
              <Button variant="outline" className="w-full">
                Back to Practice
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  // Pre-session start screen
  if (!isSessionActive) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 pt-20">
        <Card className="max-w-md w-full p-8 text-center">
          <Link
            href="/practice"
            className="absolute top-4 left-4 flex items-center gap-1 text-text-secondary dark:text-text-secondary-dark hover:text-jade"
          >
            <ChevronLeft className="h-4 w-4" />
            Back
          </Link>

          <div className="w-24 h-24 mx-auto mb-6">
            <ProgressRing value={0} size={96} strokeWidth={6} />
          </div>
          
          <h1 className="text-2xl font-bold text-text-primary dark:text-text-primary-dark mb-2">
            {targetDuration}-Minute Session
          </h1>
          <p className="text-text-secondary dark:text-text-secondary-dark mb-2">
            {sequence?.name}
          </p>
          <p className="text-sm text-text-muted dark:text-text-muted-dark mb-6">
            {moves.length} moves • Auto-advances through sequence
          </p>

          {/* Audio selection */}
          <Card className="p-4 mb-6 text-left">
            <AudioLayer />
          </Card>

          <Button onClick={handleStart} size="lg" className="w-full gap-2">
            <Play className="h-5 w-5" />
            Begin Session
          </Button>
        </Card>
      </div>
    );
  }

  // Active session
  return (
    <div className="min-h-screen pb-24 md:pb-8">
      {/* Timer bar */}
      <div className={cn(
        'fixed top-16 left-0 right-0 z-30',
        'bg-surface-1/95 dark:bg-surface-1-dark/95 backdrop-blur-sm',
        'border-b border-border dark:border-border-dark',
        'px-4 py-3'
      )}>
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <ProgressRing 
              value={progress} 
              size={48} 
              strokeWidth={4} 
              showLabel 
            />
            <div>
              <div className="font-semibold text-text-primary dark:text-text-primary-dark">
                {formatDuration(elapsedSeconds)} / {formatDuration(targetSeconds)}
              </div>
              <div className="text-sm text-text-muted dark:text-text-muted-dark">
                Move {currentMoveIndex + 1} of {moves.length}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isPaused ? (
              <Button variant="primary" size="sm" onClick={handleResume} className="gap-1">
                <Play className="h-4 w-4" />
                Resume
              </Button>
            ) : (
              <Button variant="outline" size="sm" onClick={handlePause} className="gap-1">
                <Pause className="h-4 w-4" />
                Pause
              </Button>
            )}
            <Button variant="ghost" size="icon" onClick={handleStop}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Video player */}
      <div className="pt-32 md:pt-36">
        <div className="max-w-4xl mx-auto px-4">
          {currentMove && (
            <>
              <VideoPlayer
                src={currentMove.videoUrl}
                poster={currentMove.thumbnailUrl}
                title={currentMove.name}
                onEnded={handleMoveComplete}
                hasNext={currentMoveIndex < moves.length - 1}
                hasPrevious={currentMoveIndex > 0}
                onNext={() => setCurrentMoveIndex(prev => prev + 1)}
                onPrevious={() => setCurrentMoveIndex(prev => prev - 1)}
              />

              {/* Move info */}
              <div className="mt-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-text-primary dark:text-text-primary-dark">
                    {currentMove.name}
                    {currentMove.chineseName && (
                      <span className="ml-2 text-text-muted dark:text-text-muted-dark font-serif">
                        {currentMove.chineseName}
                      </span>
                    )}
                  </h2>
                </div>

                {/* Cues */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Card className="p-3 bg-jade/10 border-jade/30">
                    <div className="text-sm font-medium text-jade mb-1">🌬️ Breathing</div>
                    <p className="text-sm text-text-primary dark:text-text-primary-dark">
                      {currentMove.breathingCue}
                    </p>
                  </Card>
                  <Card className="p-3 bg-stone/10 border-stone/30">
                    <div className="text-sm font-medium text-stone mb-1">🧘 Focus</div>
                    <p className="text-sm text-text-primary dark:text-text-primary-dark">
                      {currentMove.mentalFocusCue}
                    </p>
                  </Card>
                </div>

                {/* Audio */}
                <Card className="p-4">
                  <AudioLayer isVideoPlaying={videoIsPlaying && !isPaused} />
                </Card>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Pause overlay */}
      {isPaused && (
        <div className="fixed inset-0 z-40 bg-background/90 flex items-center justify-center">
          <Card className="p-8 text-center">
            <Pause className="h-16 w-16 mx-auto text-text-muted dark:text-text-muted-dark mb-4" />
            <h2 className="text-xl font-semibold text-text-primary dark:text-text-primary-dark mb-2">
              Session Paused
            </h2>
            <p className="text-text-secondary dark:text-text-secondary-dark mb-6">
              {formatDuration(elapsedSeconds)} elapsed
            </p>
            <div className="space-y-3">
              <Button onClick={handleResume} size="lg" className="w-full gap-2">
                <Play className="h-5 w-5" />
                Resume
              </Button>
              <Button variant="outline" onClick={handleStop} className="w-full">
                End Session
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

export default function SessionPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-2 border-jade border-t-transparent rounded-full" />
      </div>
    }>
      <SessionContent />
    </Suspense>
  );
}
