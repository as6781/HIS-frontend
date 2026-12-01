import type { ButtonHTMLAttributes } from 'react';
import { clsx } from 'clsx';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
};

export function Button({ className, variant = 'primary', size = 'md', ...props }: ButtonProps) {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/20 disabled:pointer-events-none disabled:opacity-50',
        { 'bg-brand text-white shadow-sm hover:bg-brand-dark': variant === 'primary' },
        { 'border border-line bg-white text-ink hover:bg-canvas': variant === 'secondary' },
        { 'text-muted hover:bg-canvas hover:text-ink': variant === 'ghost' },
        { 'px-3 py-2 text-sm': size === 'sm' },
        { 'px-4 py-2.5 text-sm': size === 'md' },
        { 'px-5 py-3 text-base': size === 'lg' },
        className,
      )}
      {...props}
    />
  );
}
