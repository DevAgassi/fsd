import { cn } from '@/shared/lib/cn';

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export function Input({
  label,
  error,
  size = 'md',
  fullWidth = false,
  className,
  id,
  ...props
}: InputProps) {
  const sizeClasses = {
    sm: 'px-sm py-xs text-sm',
    md: 'px-md py-sm text-base',
    lg: 'px-lg py-md text-lg',
  };

  const inputClasses = cn(
    'border border-secondary-300 rounded-md transition-all duration-base',
    'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
    sizeClasses[size],
    fullWidth && 'w-full',
    error && 'border-error-500 focus:ring-error-500',
    className
  );

  const labelClasses = 'block text-sm font-medium text-secondary-700 mb-xs';

  return (
    <div className={fullWidth ? 'w-full' : ''}>
      {label && (
        <label htmlFor={id} className={labelClasses}>
          {label}
        </label>
      )}
      <input className={inputClasses} id={id} {...props} />
      {error && (
        <p className="text-error-600 text-xs mt-xs">{error}</p>
      )}
    </div>
  );
}
