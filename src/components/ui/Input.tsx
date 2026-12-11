import { useId, type InputHTMLAttributes, type ReactNode } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  leading?: ReactNode;
}

export default function Input({
  label,
  hint,
  leading,
  id,
  className = "",
  ...rest
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-[var(--ink)]">
          {label}
        </label>
      )}
      <div className="flex items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 transition-colors focus-within:border-[var(--brand)] focus-within:ring-2 focus-within:ring-[var(--ring)]">
        {leading && <span className="mr-2 text-[var(--ink-faint)]">{leading}</span>}
        <input
          id={inputId}
          className={`w-full bg-transparent py-3 text-base text-[var(--ink)] outline-none placeholder:text-[var(--ink-faint)] disabled:cursor-not-allowed disabled:text-[var(--ink-muted)] ${className}`}
          {...rest}
        />
      </div>
      {hint && <p className="text-xs text-[var(--ink-muted)]">{hint}</p>}
    </div>
  );
}
