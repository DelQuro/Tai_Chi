import Link from 'next/link';
import { PageContainer } from '@/components/layout/page-container';
import { Button } from '@/components/ui/button';
import { Home } from '@/components/ui/icon';

export default function NotFound() {
  return (
    <PageContainer className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        {/* Decorative Chinese character */}
        <span 
          className="block text-[120px] font-serif text-text-primary/10 leading-none mb-4"
          aria-hidden="true"
        >
          迷
        </span>
        
        <h1 className="text-2xl font-bold text-text-primary dark:text-text-primary-dark mb-2">
          Page Not Found
        </h1>
        <p className="text-text-secondary dark:text-text-secondary-dark mb-6 max-w-md">
          The path you seek does not exist. Return to the beginning and find your way.
        </p>
        
        <Link href="/">
          <Button className="gap-2">
            <Home className="h-4 w-4" />
            Return Home
          </Button>
        </Link>
      </div>
    </PageContainer>
  );
}
