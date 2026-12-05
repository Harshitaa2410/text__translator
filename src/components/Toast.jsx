import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Toast({ toast, onClose }) {
  const styles = {
    success: {
      icon: CheckCircle2,
      border: 'border-emerald-400/40',
      bg: 'bg-emerald-950/85 text-emerald-100',
      iconColor: 'text-emerald-400',
    },
    error: {
      icon: AlertCircle,
      border: 'border-rose-400/40',
      bg: 'bg-rose-950/85 text-rose-100',
      iconColor: 'text-rose-400',
    },
    info: {
      icon: Info,
      border: 'border-cyan-400/40',
      bg: 'bg-slate-900/90 text-cyan-100',
      iconColor: 'text-cyan-400',
    },
  };

  return (
    <div className="pointer-events-none fixed right-4 bottom-4 z-50 flex max-w-sm flex-col gap-2 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ duration: 0.2 }}
            role="status"
            className={`pointer-events-auto flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-2xl backdrop-blur-xl ${
              (styles[toast.type] || styles.info).border
            } ${(styles[toast.type] || styles.info).bg}`}
          >
            {(() => {
              const Icon = (styles[toast.type] || styles.info).icon;
              return (
                <Icon
                  className={`h-5 w-5 shrink-0 ${(styles[toast.type] || styles.info).iconColor}`}
                />
              );
            })()}
            <p className="text-sm font-medium">{toast.message}</p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Dismiss notification"
              className="ml-1 rounded-lg p-1 opacity-70 transition-opacity hover:opacity-100"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
