import React from 'react';

export const Button = React.forwardRef(({
  children,
  type = 'button',
  variant = 'primary',
  loading = false,
  disabled = false,
  icon: Icon,
  className = '',
  ...props
}, ref) => {
  // Variant CSS styles
  const variants = {
    primary: `
      bg-brand-600 text-white hover:bg-brand-700 active:scale-[0.98] 
      shadow-lg shadow-brand-500/25 dark:shadow-brand-500/10 focus:ring-brand-500/30
    `,
    secondary: `
      bg-slate-100 text-slate-800 hover:bg-slate-200 active:scale-[0.98]
      dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 focus:ring-slate-500/25
    `,
    outline: `
      border border-slate-200 dark:border-slate-800 bg-transparent text-slate-700 dark:text-slate-300
      hover:bg-slate-50 dark:hover:bg-slate-900 active:scale-[0.98] focus:ring-slate-500/10
    `,
    danger: `
      bg-red-600 text-white hover:bg-red-700 active:scale-[0.98]
      shadow-lg shadow-red-500/20 focus:ring-red-500/30
    `
  };

  const isBtnDisabled = disabled || loading;

  return (
    <button
      ref={ref}
      type={type}
      disabled={isBtnDisabled}
      className={`
        relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3
        text-sm font-semibold tracking-wide transition-all duration-200 select-none
        focus:outline-none focus:ring-4 focus:ring-offset-0 disabled:opacity-50 disabled:pointer-events-none
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {/* Loading Spinner */}
      {loading && (
        <svg
          className="animate-spin -ml-1 mr-0.5 h-4 w-4 text-current"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      
      {/* Dynamic Icon */}
      {!loading && Icon && (
        <Icon size={16} strokeWidth={2.5} className="shrink-0" />
      )}
      
      <span>{children}</span>
    </button>
  );
});

Button.displayName = 'Button';
