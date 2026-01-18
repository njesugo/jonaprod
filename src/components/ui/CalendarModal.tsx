'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect } from 'react';

interface CalendarModalProps {
  isOpen: boolean;
  onClose: () => void;
  calLink?: string;
}

export function CalendarModal({ isOpen, onClose, calLink = "jonaprod" }: CalendarModalProps) {
  // Empêcher le scroll du body quand la modal est ouverte
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Fermer avec Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-4 sm:inset-8 lg:inset-16 z-50 flex items-center justify-center"
          >
            <div className="relative w-full max-w-4xl h-full max-h-[800px] bg-white rounded-2xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-4 bg-white border-b border-neutral-200 z-10">
                <div>
                  <h3 className="text-lg font-medium text-neutral-900">
                    Réserver un appel stratégique
                  </h3>
                  <p className="text-sm text-neutral-500">
                    30 minutes • Gratuit • En visio
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-neutral-100 transition-colors"
                >
                  <X className="w-5 h-5 text-neutral-500" />
                </button>
              </div>

              {/* Cal.com iframe */}
              <div className="pt-20 h-full">
                <iframe
                  src="https://cal.com/jonaprod-tmwo6z/30min?embed=true&theme=light"
                  className="w-full h-full border-0"
                  title="Réserver un appel"
                />
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
