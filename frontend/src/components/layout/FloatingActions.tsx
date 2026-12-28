'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Headset, Mail, MessageSquare, X } from 'lucide-react';
import { COMPANY, getWhatsAppProductUrl } from '@/lib/constants';

interface FloatingActionsProps {
  onOpenInquiry: () => void;
}

export default function FloatingActions({ onOpenInquiry }: FloatingActionsProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-end gap-3"
          >
            {/* Email Inquiry Button */}
            <div className="group flex items-center gap-2">
              <span className="hidden sm:inline-block px-3 py-1.5 rounded-lg bg-brand-black text-white text-xs font-bold shadow-lg opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all pointer-events-none">
                Email / Quote ({COMPANY.email})
              </span>
              <motion.button
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setOpen(false);
                  onOpenInquiry();
                }}
                aria-label="Direct Email Inquiry"
                title={`Direct Email Inquiry (${COMPANY.email})`}
                className="w-12 h-12 rounded-full bg-brand-black text-white shadow-xl hover:bg-brand-red transition-colors border-2 border-white flex items-center justify-center"
              >
                <Mail className="w-5 h-5" />
              </motion.button>
            </div>

            {/* WhatsApp Chat Button */}
            <div className="group flex items-center gap-2">
              <span className="hidden sm:inline-block px-3 py-1.5 rounded-lg bg-brand-black text-white text-xs font-bold shadow-lg opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all pointer-events-none">
                WhatsApp {COMPANY.phone}
              </span>
              <motion.a
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.95 }}
                href={getWhatsAppProductUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                aria-label="WhatsApp Chat"
                title={`Chat on WhatsApp (${COMPANY.phone})`}
                className="w-12 h-12 rounded-full bg-[#25D366] text-white shadow-xl hover:opacity-95 transition border-2 border-white flex items-center justify-center"
              >
                <MessageSquare className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Site-Matched Toggle Button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close contact options' : 'Open contact options'}
        title={open ? 'Close' : 'Contact Sales (WhatsApp & Email)'}
        className={`relative w-14 h-14 rounded-full text-white shadow-xl border-2 border-white flex items-center justify-center transition-colors duration-200 ${
          open ? 'bg-brand-black hover:bg-zinc-800' : 'bg-brand-red hover:bg-brand-red-dark shadow-red-glow'
        }`}
      >
        {!open && (
          <span className="absolute inset-0 rounded-full bg-brand-red animate-ping opacity-25 pointer-events-none" />
        )}
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="relative z-10 flex items-center justify-center"
            >
              <X className="w-6 h-6" />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="relative z-10 flex items-center justify-center"
            >
              <Headset className="w-6 h-6" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
