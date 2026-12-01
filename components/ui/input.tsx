import type { InputHTMLAttributes } from 'react';
import { clsx } from 'clsx';

type InputProps = InputHTMLAttributes<HTMLInputElement> & { label?: string; error?: string };

export function Input({ className, label, error, id, ...props }: InputProps) {
  const inputId = id ?? props.name;
  return (
    <div className="grid gap-1.5">
      {label && <label className="text-sm font-medium text-ink" htmlFor={inputId}>{label}</label>}
      <input
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={clsx('rounded-xl border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-brand focus:ring-brand', error && 'border-red-400 focus:border-red-500 focus:ring-red-500', className)}
        {...props}
      />
      {error && <p id={`${inputId}-error`} className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
