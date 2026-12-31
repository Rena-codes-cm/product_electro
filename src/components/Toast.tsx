import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export function Toast() {
  const { toast, dismissToast } = useStore();

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md pointer-events-none"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto flex items-center justify-between gap-4 rounded-xl bg-[#1C1C1E] dark:bg-[#F4F0E8] text-[#FAF8F5] dark:text-[#1C1C1E] px-5 py-3.5 shadow-lg border border-[#32302D] dark:border-[#DFD8CC]"
            role="status"
          >
            <p className="text-sm font-medium leading-snug">{toast.text}</p>
            <div className="flex items-center gap-3 shrink-0">
              {toast.actionLabel && toast.actionTo && (
                <Link
                  to={toast.actionTo}
                  onClick={dismissToast}
                  className="text-xs font-semibold text-[#D1B681] dark:text-[#7E6230] hover:underline whitespace-nowrap"
                >
                  {toast.actionLabel}
                </Link>
              )}
              <button
                type="button"
                onClick={dismissToast}
                aria-label="Dismiss notification"
                className="p-1 text-[#C8C2B8] dark:text-[#57534E] hover:text-white dark:hover:text-black transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
