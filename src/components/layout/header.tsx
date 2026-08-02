'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/components/providers/theme-provider';
import { Moon, Sun, Menu } from '@/components/ui/icon';

interface HeaderProps {
  onMenuClick?: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className={cn(
      'fixed top-0 left-0 right-0 z-40',
      'bg-background/80 backdrop-blur-lg',
      'border-b border-border dark:border-border-dark',
      'safe-top'
    )}>
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-jade flex items-center justify-center">
            <span className="text-white font-bold text-lg">禅</span>
          </div>
          <span className="font-semibold text-lg text-text-primary dark:text-text-primary-dark">
            ZenFlow
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <NavLink href="/library" active={pathname.startsWith('/library')}>
            Library
          </NavLink>
          <NavLink href="/practice" active={pathname.startsWith('/practice')}>
            Practice
          </NavLink>
          <NavLink href="/progress" active={pathname.startsWith('/progress')}>
            Progress
          </NavLink>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onMenuClick}
            className="md:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        'text-sm font-medium transition-colors duration-200',
        active
          ? 'text-jade'
          : 'text-text-secondary dark:text-text-secondary-dark hover:text-text-primary dark:hover:text-text-primary-dark'
      )}
    >
      {children}
    </Link>
  );
}
