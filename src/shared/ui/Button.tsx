import { cn } from '@/shared/lib/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'error' | 'warning';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  className,
  children,
  ...props
}: ButtonProps) {
  // Розміри - використовуємо design tokens з tailwind.config
  const sizeClasses = {
    xs: 'px-sm py-xs text-xs',      // 8px padding, 12px font
    sm: 'px-md py-sm text-sm',      // 16px, 8px, 14px
    md: 'px-lg py-md text-base',    // 24px, 16px, 16px
    lg: 'px-xl py-lg text-lg',      // 32px, 24px, 18px
  };

  // Варіанти - використовуємо color palette
  const variantClasses = {
    primary:
      'bg-primary-600 text-white hover:bg-primary-700 disabled:bg-primary-300 disabled:cursor-not-allowed',
    secondary:
      'bg-secondary-200 text-secondary-900 hover:bg-secondary-300 disabled:bg-secondary-100 disabled:cursor-not-allowed',
    success:
      'bg-success-600 text-white hover:bg-success-700 disabled:bg-success-300 disabled:cursor-not-allowed',
    error:
      'bg-error-600 text-white hover:bg-error-700 disabled:bg-error-300 disabled:cursor-not-allowed',
    warning:
      'bg-warning-600 text-white hover:bg-warning-700 disabled:bg-warning-300 disabled:cursor-not-allowed',
  };

  return (
    <button
      disabled={disabled || isLoading}
      className={cn(
        // Base styles
        'rounded-md font-semibold transition-all duration-base cursor-pointer',
        'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 focus:ring-offset-white',
        // Size and variant
        sizeClasses[size],
        variantClasses[variant],
        // Loading state
        isLoading && 'opacity-70 cursor-not-allowed',
        disabled && 'cursor-not-allowed',
        // Custom className
        className
      )}
      {...props}
    >
      {isLoading ? (
        <span className="flex items-center gap-sm">
          <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"></span>
          {children}
        </span>
      ) : (
        children
      )}
    </button>
  );
}
