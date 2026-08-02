'use client';

import { PageContainer, PageHeader, Section } from '@/components/layout/page-container';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store/app-store';
import { useTheme } from '@/components/providers/theme-provider';
import { audioTracks } from '@/data/audio-tracks';
import { PLAYBACK_SPEEDS, APP_NAME, APP_TAGLINE } from '@/lib/constants';
import { formatFileSize } from '@/lib/utils';
import {
  Moon,
  Sun,
  Volume2,
  Play,
  Download,
  Trash2,
  Info,
  ChevronRight,
} from '@/components/ui/icon';
import { cn } from '@/lib/utils';

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();
  const {
    selectedAudioTrackId,
    setSelectedAudioTrackId,
    playbackSpeed,
    setPlaybackSpeed,
    analyticsEnabled,
    setAnalyticsEnabled,
  } = useAppStore();

  // Mock storage data - would come from actual storage calculation
  const storageUsed = 0;
  const maxStorage = 500 * 1024 * 1024; // 500MB

  return (
    <PageContainer>
      <PageHeader
        title="Settings"
        description="Customize your ZenFlow experience"
      />

      {/* Appearance */}
      <Section title="Appearance">
        <Card className="divide-y divide-border dark:divide-border-dark">
          <SettingRow
            icon={theme === 'dark' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            title="Theme"
            description={theme === 'dark' ? 'Dark mode (recommended)' : 'Light mode'}
            action={
              <button
                onClick={toggleTheme}
                className={cn(
                  'relative w-14 h-8 rounded-full transition-colors',
                  theme === 'dark' ? 'bg-jade' : 'bg-surface-3 dark:bg-surface-3-dark'
                )}
              >
                <span
                  className={cn(
                    'absolute top-1 w-6 h-6 rounded-full bg-white transition-transform',
                    theme === 'dark' ? 'left-7' : 'left-1'
                  )}
                />
              </button>
            }
          />
        </Card>
      </Section>

      {/* Playback */}
      <Section title="Playback">
        <Card className="divide-y divide-border dark:divide-border-dark">
          <SettingRow
            icon={<Volume2 className="h-5 w-5" />}
            title="Default Ambient Sound"
            description="Sound that plays with videos"
            action={
              <select
                value={selectedAudioTrackId}
                onChange={(e) => setSelectedAudioTrackId(e.target.value)}
                className={cn(
                  'px-3 py-2 rounded-lg appearance-none cursor-pointer',
                  'bg-surface-1 dark:bg-surface-1-dark',
                  'border border-border dark:border-border-dark',
                  'text-text-primary dark:text-text-primary-dark',
                  'focus:outline-none focus:ring-2 focus:ring-jade'
                )}
              >
                {audioTracks.map((track) => (
                  <option key={track.id} value={track.id}>
                    {track.name}
                  </option>
                ))}
              </select>
            }
          />
          <SettingRow
            icon={<Play className="h-5 w-5" />}
            title="Default Playback Speed"
            description="Speed for video playback"
            action={
              <select
                value={playbackSpeed}
                onChange={(e) => setPlaybackSpeed(parseFloat(e.target.value) as 0.5 | 0.75 | 1 | 1.25 | 1.5)}
                className={cn(
                  'px-3 py-2 rounded-lg appearance-none cursor-pointer',
                  'bg-surface-1 dark:bg-surface-1-dark',
                  'border border-border dark:border-border-dark',
                  'text-text-primary dark:text-text-primary-dark',
                  'focus:outline-none focus:ring-2 focus:ring-jade'
                )}
              >
                {PLAYBACK_SPEEDS.map((speed) => (
                  <option key={speed} value={speed}>
                    {speed}x
                  </option>
                ))}
              </select>
            }
          />
        </Card>
      </Section>

      {/* Storage */}
      <Section title="Storage">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Download className="h-5 w-5 text-jade" />
              <div>
                <div className="font-medium text-text-primary dark:text-text-primary-dark">
                  Downloaded Content
                </div>
                <div className="text-sm text-text-secondary dark:text-text-secondary-dark">
                  {formatFileSize(storageUsed)} of {formatFileSize(maxStorage)} used
                </div>
              </div>
            </div>
          </div>
          
          {/* Storage bar */}
          <div className="h-2 bg-surface-2 dark:bg-surface-2-dark rounded-full overflow-hidden mb-4">
            <div
              className="h-full bg-jade rounded-full transition-all"
              style={{ width: `${(storageUsed / maxStorage) * 100}%` }}
            />
          </div>

          {storageUsed > 0 ? (
            <Button variant="outline" className="w-full gap-2 text-rose-500 border-rose-500/30 hover:bg-rose-500/10">
              <Trash2 className="h-4 w-4" />
              Clear All Downloads
            </Button>
          ) : (
            <p className="text-sm text-text-muted dark:text-text-muted-dark text-center">
              No content downloaded yet. Download moves and sequences for offline practice.
            </p>
          )}
        </Card>
      </Section>

      {/* Privacy */}
      <Section title="Privacy">
        <Card className="divide-y divide-border dark:divide-border-dark">
          <SettingRow
            icon={<Info className="h-5 w-5" />}
            title="Analytics"
            description="Help improve ZenFlow with anonymous usage data"
            action={
              <button
                onClick={() => setAnalyticsEnabled(!analyticsEnabled)}
                className={cn(
                  'relative w-14 h-8 rounded-full transition-colors',
                  analyticsEnabled ? 'bg-jade' : 'bg-surface-3 dark:bg-surface-3-dark'
                )}
              >
                <span
                  className={cn(
                    'absolute top-1 w-6 h-6 rounded-full bg-white transition-transform',
                    analyticsEnabled ? 'left-7' : 'left-1'
                  )}
                />
              </button>
            }
          />
        </Card>
        <p className="mt-2 text-sm text-text-muted dark:text-text-muted-dark">
          All data is stored locally on your device. We never collect personal information.
        </p>
      </Section>

      {/* About */}
      <Section title="About">
        <Card className="divide-y divide-border dark:divide-border-dark">
          <div className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-jade flex items-center justify-center">
                <span className="text-white font-bold text-lg">禅</span>
              </div>
              <div>
                <div className="font-semibold text-text-primary dark:text-text-primary-dark">
                  {APP_NAME}
                </div>
                <div className="text-sm text-text-secondary dark:text-text-secondary-dark">
                  {APP_TAGLINE}
                </div>
              </div>
            </div>
            <p className="text-sm text-text-muted dark:text-text-muted-dark">
              Version 1.0.0
            </p>
          </div>
          
          <LinkRow href="/legal/privacy" title="Privacy Policy" />
          <LinkRow href="/legal/terms" title="Terms of Service" />
        </Card>
      </Section>

      {/* Demo notice */}
      <Card className="p-4 bg-jade/10 border-jade/20 mt-6">
        <p className="text-sm text-text-secondary dark:text-text-secondary-dark">
          <strong className="text-jade">Demo Version:</strong> This is a demonstration app with 
          placeholder content. Replace videos and audio with licensed content before publishing.
        </p>
      </Card>
    </PageContainer>
  );
}

function SettingRow({
  icon,
  title,
  description,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  description?: string;
  action: React.ReactNode;
}) {
  return (
    <div className="p-4 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div className="text-text-secondary dark:text-text-secondary-dark">{icon}</div>
        <div className="flex-1 min-w-0">
          <div className="font-medium text-text-primary dark:text-text-primary-dark">
            {title}
          </div>
          {description && (
            <div className="text-sm text-text-secondary dark:text-text-secondary-dark truncate">
              {description}
            </div>
          )}
        </div>
      </div>
      {action}
    </div>
  );
}

function LinkRow({ href, title }: { href: string; title: string }) {
  return (
    <a
      href={href}
      className="p-4 flex items-center justify-between hover:bg-surface-1 dark:hover:bg-surface-1-dark transition-colors"
    >
      <span className="text-text-primary dark:text-text-primary-dark">{title}</span>
      <ChevronRight className="h-4 w-4 text-text-muted dark:text-text-muted-dark" />
    </a>
  );
}
