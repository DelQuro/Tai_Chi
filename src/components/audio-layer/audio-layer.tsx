'use client';

import { useRef, useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store/app-store';
import { audioTracks, getAudioTrackById, audioTrackIcons } from '@/data/audio-tracks';
import { Button } from '@/components/ui/button';
import { Icon, Volume2, VolumeX } from '@/components/ui/icon';

interface AudioLayerProps {
  className?: string;
  isVideoPlaying?: boolean;
}

export function AudioLayer({ className, isVideoPlaying = false }: AudioLayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);

  const {
    selectedAudioTrackId,
    setSelectedAudioTrackId,
    audioVolume,
    setAudioVolume,
    isAudioPlaying,
    setIsAudioPlaying,
  } = useAppStore();

  const selectedTrack = getAudioTrackById(selectedAudioTrackId);
  const isSilence = selectedAudioTrackId === 'silence';

  // Sync audio playback with video
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || isSilence) return;

    if (isVideoPlaying && !isAudioPlaying) {
      audio.play().catch(() => {
        // Autoplay may be blocked
      });
      setIsAudioPlaying(true);
    } else if (!isVideoPlaying && isAudioPlaying) {
      audio.pause();
      setIsAudioPlaying(false);
    }
  }, [isVideoPlaying, isAudioPlaying, isSilence, setIsAudioPlaying]);

  // Update volume
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = audioVolume;
  }, [audioVolume]);

  // Handle track change
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isSilence) {
      audio.pause();
      setIsAudioPlaying(false);
    } else if (selectedTrack) {
      audio.src = selectedTrack.audioUrl;
      audio.loop = selectedTrack.isLoopable;
      if (isVideoPlaying) {
        audio.play().catch(() => {});
      }
    }
  }, [selectedAudioTrackId, selectedTrack, isSilence, isVideoPlaying, setIsAudioPlaying]);

  const handleTrackSelect = useCallback((trackId: string) => {
    setSelectedAudioTrackId(trackId);
  }, [setSelectedAudioTrackId]);

  const handleVolumeChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setAudioVolume(parseFloat(e.target.value));
  }, [setAudioVolume]);

  const toggleMute = useCallback(() => {
    setAudioVolume(audioVolume === 0 ? 0.4 : 0);
  }, [audioVolume, setAudioVolume]);

  return (
    <div className={cn('space-y-4', className)}>
      {/* Hidden audio element */}
      <audio ref={audioRef} preload="metadata" />

      {/* Track selector */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-text-secondary dark:text-text-secondary-dark">
          Ambient Sound
        </label>
        <div className="flex flex-wrap gap-2">
          {audioTracks.map((track) => {
            const isSelected = track.id === selectedAudioTrackId;
            const IconName = audioTrackIcons[track.type];

            return (
              <button
                key={track.id}
                onClick={() => handleTrackSelect(track.id)}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-lg',
                  'border transition-all duration-200',
                  'text-sm font-medium',
                  isSelected
                    ? 'bg-jade/20 border-jade text-jade'
                    : 'bg-surface-1 dark:bg-surface-1-dark border-border dark:border-border-dark text-text-secondary dark:text-text-secondary-dark hover:border-jade/50'
                )}
              >
                <Icon name={IconName} className="h-4 w-4" />
                {track.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Volume control (only show when not silence) */}
      {!isSilence && (
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMute}
            className="text-text-secondary dark:text-text-secondary-dark"
          >
            {audioVolume === 0 ? (
              <VolumeX className="h-5 w-5" />
            ) : (
              <Volume2 className="h-5 w-5" />
            )}
          </Button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={audioVolume}
            onChange={handleVolumeChange}
            className="flex-1 accent-jade h-2"
            aria-label="Ambient volume"
          />
          <span className="text-sm text-text-muted dark:text-text-muted-dark w-12 text-right">
            {Math.round(audioVolume * 100)}%
          </span>
        </div>
      )}
    </div>
  );
}

// Compact version for video player overlay
export function AudioLayerCompact({ className }: { className?: string }) {
  const { selectedAudioTrackId, setSelectedAudioTrackId, audioVolume, setAudioVolume } = useAppStore();
  const selectedTrack = getAudioTrackById(selectedAudioTrackId);
  const isSilence = selectedAudioTrackId === 'silence';

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <select
        value={selectedAudioTrackId}
        onChange={(e) => setSelectedAudioTrackId(e.target.value)}
        className={cn(
          'bg-surface-1-dark/80 border border-border-dark rounded-lg px-2 py-1',
          'text-sm text-white appearance-none cursor-pointer',
          'focus:outline-none focus:ring-2 focus:ring-jade'
        )}
      >
        {audioTracks.map((track) => (
          <option key={track.id} value={track.id}>
            {track.name}
          </option>
        ))}
      </select>

      {!isSilence && (
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={audioVolume}
          onChange={(e) => setAudioVolume(parseFloat(e.target.value))}
          className="w-16 accent-jade"
          aria-label="Ambient volume"
        />
      )}
    </div>
  );
}
