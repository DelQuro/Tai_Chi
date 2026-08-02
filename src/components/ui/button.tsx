import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, disabled, children, ...props }, ref) => {
    const baseStyles = cn(
      'inline-flex items-center justify-center font-medium transition-all duration-[var(--animation-normal)]',
      'focus:outline-none focus-visible:ring-2 focus-visible:ring-jade focus-visible:ring-offset-2',
      'disabled:opacity-50 disabled:pointer-events-none',
      'active:scale-[0.98]',
      // Minimum touch target
      'min-h-[44px]'
    );

    const variants = {
      primary: cn(
        'bg-jade text-white hover:bg-jade-dark',
        'dark:bg-jade dark:hover:bg-jade-dark'
      ),
      secondary: cn(
        'bg-stone text-slate-900 hover:bg-stone-dark',
        'dark:bg-stone dark:text-slate-900 dark:hover:bg-stone-dark'
      ),
      ghost: cn(
        'bg-transparent hover:bg-surface-2',
        'text-text-secondary hover:text-text-primary',
        'dark:hover:bg-surface-2-dark dark:text-text-secondary-dark dark:hover:text-text-primary-dark'
      ),
      outline: cn(
        'border border-border bg-transparent hover:bg-surface-1',
        'text-text-primary',
        'dark:border-border-dark dark:hover:bg-surface-1-dark dark:text-text-primary-dark'
      ),
      danger: cn(
        'bg-red-500 text-white hover:bg-red-600',
        'dark:bg-red-600 dark:hover:bg-red-700'
      ),
    };

    const sizes = {
      sm: 'h-8 px-3 text-sm rounded-md',
      md: 'h-11 px-5 text-base rounded-lg',
      lg: 'h-14 px-8 text-lg rounded-xl',
      icon: 'h-11 w-11 rounded-lg p-0',
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : null}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
