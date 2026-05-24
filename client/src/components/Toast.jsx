import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const Toast = ({
  id,
  message,
  type = 'info',
  onClose,
  duration = 4000
}) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id);
    }, duration);

    return () => clearTimeout(timer);
  }, [id, duration, onClose]);

  const configs = {
    success: {
      bg: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-100 dark:border-emerald-900/50',
      text: 'text-slate-800 dark:text-emerald-250',
      icon: CheckCircle2,
      iconColor: 'text-emerald-500'
    },
    error: {
      bg: 'bg-rose-50 dark:bg-rose-950/40 border-rose-100 dark:border-rose-900/50',
      text: 'text-slate-800 dark:text-rose-250',
      icon: AlertCircle,
      iconColor: 'text-rose-500'
    },
    info: {
      bg: 'bg-blue-50 dark:bg-blue-950/40 border-blue-100 dark:border-blue-900/50',
      text: 'text-slate-800 dark:text-blue-250',
      icon: Info,
      iconColor: 'text-blue-500'
    }
  };

  const current = configs[type] || configs.info;
  const IconComponent = current.icon;

  return (
    <div
      role="alert"
      className={`
        flex items-start gap-3 w-[340px] max-w-full rounded-2xl border p-4 shadow-xl shadow-slate-900/5
        glass animate-toast-in select-none relative overflow-hidden group
        ${current.bg}
      `}
    >
      <div className={`shrink-0 mt-0.5 ${current.iconColor}`}>
        <IconComponent size={20} strokeWidth={2} />
      </div>
      
      <div className="flex-1 pr-4">
        <p className={`text-sm font-semibold leading-relaxed tracking-wide ${current.text}`}>
          {message}
        </p>
      </div>

      <button
        onClick={() => onClose(id)}
        className="shrink-0 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-0.5 rounded-lg focus:outline-none"
        aria-label="Dismiss notification"
      >
        <X size={16} strokeWidth={2} />
      </button>

      {/* Progress slider bar underlay */}
      <div 
        className="absolute bottom-0 left-0 h-1 bg-current opacity-[0.12] dark:opacity-[0.25]"
        style={{
          width: '100%',
          animation: `shrink-progress ${duration}ms linear forwards`
        }}
      />

      <style>{`
        @keyframes shrink-progress {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
    </div>
  );
};

export const ToastContainer = ({ toasts, removeToast }) => {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div
      className="fixed top-6 right-6 z-[9999] flex flex-col gap-3 pointer-events-auto"
      style={{ isolation: 'isolate' }}
    >
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          id={toast.id}
          message={toast.message}
          type={toast.type}
          duration={toast.duration}
          onClose={removeToast}
        />
      ))}
    </div>
  );
};
