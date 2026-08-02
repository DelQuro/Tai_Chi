import { PageContainer, PageHeader, Section } from '@/components/layout/page-container';
import { Card } from '@/components/ui/card';
import { ProgressRing } from '@/components/ui/progress-bar';
import { Clock, Play, Heart, Download, Calendar, Flame } from '@/components/ui/icon';

export const metadata = {
  title: 'Progress',
  description: 'Track your Tai Chi practice progress',
};

export default function ProgressPage() {
  // These would come from database/local storage
  const stats = {
    totalMinutes: 0,
    movesWatched: 0,
    sequencesCompleted: 0,
    currentStreak: 0,
    longestStreak: 0,
    favoriteCount: 0,
    downloadCount: 0,
  };

  const weeklyGoal = 60; // minutes
  const weeklyProgress = 0;
  const weeklyPercent = Math.min((weeklyProgress / weeklyGoal) * 100, 100);

  return (
    <PageContainer>
      <PageHeader
        title="Your Progress"
        description="Track your Tai Chi practice journey"
      />

      {/* Weekly Goal */}
      <Card className="p-6 mb-6">
        <div className="flex items-center gap-6">
          <ProgressRing value={weeklyPercent} size={80} strokeWidth={6} showLabel />
          <div>
            <h2 className="text-lg font-semibold text-text-primary dark:text-text-primary-dark">
              Weekly Goal
            </h2>
            <p className="text-text-secondary dark:text-text-secondary-dark">
              {weeklyProgress} / {weeklyGoal} minutes this week
            </p>
            {weeklyProgress === 0 && (
              <p className="text-sm text-text-muted dark:text-text-muted-dark mt-1">
                Start practicing to track your progress
              </p>
            )}
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <Section title="Statistics">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            icon={<Clock className="h-5 w-5" />}
            value={stats.totalMinutes}
            label="Total Minutes"
          />
          <StatCard
            icon={<Play className="h-5 w-5" />}
            value={stats.movesWatched}
            label="Moves Watched"
          />
          <StatCard
            icon={<Calendar className="h-5 w-5" />}
            value={stats.sequencesCompleted}
            label="Sequences Completed"
          />
          <StatCard
            icon={<Flame className="h-5 w-5" />}
            value={stats.currentStreak}
            label="Day Streak"
          />
        </div>
      </Section>

      {/* Streaks */}
      <Section title="Practice Streak">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center">
                <Flame className="h-6 w-6 text-amber-500" />
              </div>
              <div>
                <div className="text-2xl font-bold text-text-primary dark:text-text-primary-dark">
                  {stats.currentStreak} days
                </div>
                <div className="text-sm text-text-secondary dark:text-text-secondary-dark">
                  Current streak
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-semibold text-text-primary dark:text-text-primary-dark">
                {stats.longestStreak} days
              </div>
              <div className="text-sm text-text-muted dark:text-text-muted-dark">
                Longest streak
              </div>
            </div>
          </div>
          
          {/* Week calendar */}
          <div className="mt-4 pt-4 border-t border-border dark:border-border-dark">
            <div className="flex justify-between">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                <div key={i} className="text-center">
                  <div className="text-xs text-text-muted dark:text-text-muted-dark mb-1">
                    {day}
                  </div>
                  <div className="w-8 h-8 rounded-full bg-surface-2 dark:bg-surface-2-dark" />
                </div>
              ))}
            </div>
          </div>
        </Card>
      </Section>

      {/* Collections */}
      <Section title="Your Collections">
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-rose-500/20 flex items-center justify-center">
                <Heart className="h-5 w-5 text-rose-500" />
              </div>
              <div>
                <div className="font-semibold text-text-primary dark:text-text-primary-dark">
                  {stats.favoriteCount}
                </div>
                <div className="text-sm text-text-secondary dark:text-text-secondary-dark">
                  Favorites
                </div>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-jade/20 flex items-center justify-center">
                <Download className="h-5 w-5 text-jade" />
              </div>
              <div>
                <div className="font-semibold text-text-primary dark:text-text-primary-dark">
                  {stats.downloadCount}
                </div>
                <div className="text-sm text-text-secondary dark:text-text-secondary-dark">
                  Downloaded
                </div>
              </div>
            </div>
          </Card>
        </div>
      </Section>

      {/* Recent Activity */}
      <Section title="Recent Activity">
        <Card className="p-8 text-center">
          <Clock className="h-12 w-12 mx-auto text-text-muted dark:text-text-muted-dark mb-3" />
          <h3 className="font-semibold text-text-primary dark:text-text-primary-dark mb-1">
            No activity yet
          </h3>
          <p className="text-text-secondary dark:text-text-secondary-dark">
            Start practicing to see your activity history
          </p>
        </Card>
      </Section>

      {/* Info */}
      <Card className="p-4 bg-jade/10 border-jade/20">
        <p className="text-sm text-text-secondary dark:text-text-secondary-dark">
          <strong className="text-jade">Privacy First:</strong> All your progress data is stored 
          locally on this device. No account required, no data shared.
        </p>
      </Card>
    </PageContainer>
  );
}

function StatCard({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: number;
  label: string;
}) {
  return (
    <Card className="p-4">
      <div className="text-jade mb-2">{icon}</div>
      <div className="text-2xl font-bold text-text-primary dark:text-text-primary-dark">
        {value}
      </div>
      <div className="text-sm text-text-secondary dark:text-text-secondary-dark">
        {label}
      </div>
    </Card>
  );
}
