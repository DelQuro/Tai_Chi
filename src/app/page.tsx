import Link from 'next/link';
import { PageContainer, Section } from '@/components/layout/page-container';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { LearningPathCardFeatured, LearningPathCard } from '@/components/cards/learning-path-card';
import { SequenceCard } from '@/components/cards/sequence-card';
import { learningPaths } from '@/data/learning-paths';
import { sequences } from '@/data/sequences';
import { ChevronRight, Play, Clock, Library } from '@/components/ui/icon';

export default function HomePage() {
  const featuredPath = learningPaths[0];
  const recentSequences = sequences.slice(0, 3);

  return (
    <PageContainer>
      {/* Hero Section */}
      <section className="relative py-12 md:py-20">
        {/* Decorative Chinese character */}
        <span 
          className="absolute top-0 right-0 text-[200px] font-serif text-text-primary/[0.03] select-none pointer-events-none"
          aria-hidden="true"
        >
          氣
        </span>

        <div className="relative">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary dark:text-text-primary-dark leading-tight">
            Find your flow.
            <br />
            <span className="text-jade">Practice Tai Chi.</span>
          </h1>
          <p className="mt-4 text-lg md:text-xl text-text-secondary dark:text-text-secondary-dark max-w-2xl">
            Learn authentic Tai Chi movements at your own pace with guided video instruction 
            and ambient meditation audio. No equipment. No schedule. Just you and the flow.
          </p>
          
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/practice">
              <Button size="lg" className="gap-2">
                <Play className="h-5 w-5" />
                Start Practice
              </Button>
            </Link>
            <Link href="/library">
              <Button variant="outline" size="lg" className="gap-2">
                <Library className="h-5 w-5" />
                Browse Library
              </Button>
            </Link>
          </div>

          {/* Quick stats */}
          <div className="mt-12 grid grid-cols-3 gap-6 max-w-md">
            <Stat value="12" label="Moves" />
            <Stat value="6" label="Sequences" />
            <Stat value="5" label="Learning Paths" />
          </div>
        </div>
      </section>

      {/* Featured Learning Path */}
      <Section
        title="Recommended for You"
        action={
          <Link href="/practice" className="text-jade text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">
            All paths <ChevronRight className="h-4 w-4" />
          </Link>
        }
      >
        <LearningPathCardFeatured path={featuredPath} />
      </Section>

      {/* Quick Start Sequences */}
      <Section
        title="Quick Start"
        description="Jump into a guided sequence"
        action={
          <Link href="/library/sequences" className="text-jade text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">
            View all <ChevronRight className="h-4 w-4" />
          </Link>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recentSequences.map((sequence) => (
            <SequenceCard key={sequence.id} sequence={sequence} />
          ))}
        </div>
      </Section>

      {/* Learning Paths */}
      <Section
        title="Learning Paths"
        description="Structured progression for your goals"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {learningPaths.slice(1, 5).map((path) => (
            <LearningPathCard key={path.id} path={path} />
          ))}
        </div>
      </Section>

      {/* Features */}
      <Section title="Practice Anywhere">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <FeatureCard
            icon={<Play className="h-6 w-6" />}
            title="Video Instruction"
            description="Watch and learn each movement with detailed demonstrations"
          />
          <FeatureCard
            icon={<span className="text-2xl">🎵</span>}
            title="Ambient Audio"
            description="Practice with calming soundscapes: water, forest, Tibetan bowls"
          />
          <FeatureCard
            icon={<Clock className="h-6 w-6" />}
            title="Timed Sessions"
            description="5, 10, 20, or 30 minute guided practice sessions"
          />
          <FeatureCard
            icon={<span className="text-2xl">📴</span>}
            title="Offline Mode"
            description="Download content for practice without internet"
          />
        </div>
      </Section>

      {/* Demo Notice */}
      <div className="mt-8 p-4 rounded-xl bg-jade/10 border border-jade/20">
        <p className="text-sm text-text-secondary dark:text-text-secondary-dark">
          <strong className="text-jade">Demo Content:</strong> This app contains placeholder videos for demonstration purposes. 
          Replace with licensed Tai Chi content before publishing.
        </p>
      </div>
    </PageContainer>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-3xl font-bold text-jade">{value}</div>
      <div className="text-sm text-text-muted dark:text-text-muted-dark">{label}</div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Card className="p-4">
      <div className="text-jade mb-3">{icon}</div>
      <h3 className="font-semibold text-text-primary dark:text-text-primary-dark mb-1">
        {title}
      </h3>
      <p className="text-sm text-text-secondary dark:text-text-secondary-dark">
        {description}
      </p>
    </Card>
  );
}
