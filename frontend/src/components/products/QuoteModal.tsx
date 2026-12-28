'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Loader2, MessageSquare, Send, X } from 'lucide-react';
import { submitInquiry } from '@/lib/api';
import { COMPANY, getWhatsAppProductUrl } from '@/lib/constants';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName?: string;
  productSku?: string;
}

export default function QuoteModal({
  isOpen,
  onClose,
  productName = '',
  productSku = '',
}: QuoteModalProps) {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    productName: productName || '',
    quantity: '',
    projectLocation: 'Dubai, UAE',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    type: 'success' | 'error';
    text: string;
    refId?: string;
  } | null>(null);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      productName: productName || prev.productName,
    }));
    setResult(null);
  }, [productName, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);
    try {
      const res = await submitInquiry({
        ...form,
        productSku,
        inquiryType: productName ? 'Product Quote Request' : 'Direct Email / Quote Inquiry',
      });
      if (res.success) {
        setResult({
          type: 'success',
          text: res.message || 'Quote request submitted successfully.',
          refId: res.data?.referenceId,
        });
      } else {
        setResult({
          type: 'error',
          text: res.error || 'Submission failed. Please try again.',
        });
      }
    } catch {
      setResult({
        type: 'error',
        text: `Unable to reach API server. You can email ${COMPANY.email} or WhatsApp us directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-zinc-200 overflow-hidden max-h-[92vh] flex flex-col"
          >
            {/* Header */}
            <div className="bg-brand-black text-white px-6 py-5 flex items-start justify-between border-b-4 border-brand-red">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-brand-red">
                  RANSONZ GLOBAL L.L.C-FZ • B2B Sales Desk
                </span>
                <h3 className="text-xl font-bold mt-1">
                  {productName ? 'Request Product Quote' : 'Direct Engineering & Sales Inquiry'}
                </h3>
              </div>
              <button
                onClick={onClose}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto">
              {result?.type === 'success' ? (
                <div className="py-6 text-center space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-brand-black">Quote Request Received</h4>
                  <p className="text-sm text-zinc-600 max-w-md mx-auto">{result.text}</p>
                  {result.refId && (
                    <div className="inline-block px-4 py-2 bg-zinc-100 rounded-lg text-xs font-mono font-semibold text-brand-black">
                      Reference ID: {result.refId}
                    </div>
                  )}
                  <div className="pt-3 flex flex-wrap justify-center gap-3">
                    <a
                      href={getWhatsAppProductUrl(form.productName, productSku)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] text-white font-semibold text-sm hover:opacity-95 transition"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Fast-Track on WhatsApp
                    </a>
                    <button
                      onClick={onClose}
                      className="px-5 py-2.5 rounded-xl border border-zinc-300 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 transition"
                    >
                      Close
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {productName && (
                    <div className="p-3 rounded-xl bg-brand-red-light/50 border border-brand-red/20 text-xs">
                      <span className="font-semibold text-brand-red uppercase tracking-wider">
                        Selected Equipment:
                      </span>
                      <p className="font-bold text-brand-black text-sm mt-0.5">{productName}</p>
                    </div>
                  )}

                  {result?.type === 'error' && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                      {result.text}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Tariq Al Mansoori"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 mb-1">
                        Company / Organization
                      </label>
                      <input
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="e.g. Emirates MEP Contracting"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 mb-1">
                        Work Email *
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@company.ae"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        required
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+971 50 XXX XXXX"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 mb-1">
                        Estimated Quantity
                      </label>
                      <input
                        type="text"
                        value={form.quantity}
                        onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                        placeholder="e.g. 50 Units / 1 Pump Skid"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 mb-1">
                        Delivery Location
                      </label>
                      <input
                        type="text"
                        value={form.projectLocation}
                        onChange={(e) => setForm({ ...form, projectLocation: e.target.value })}
                        placeholder="Dubai / Abu Dhabi / Export"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">
                      Technical Requirements / BOQ Notes
                    </label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Specify UL/FM/Civil Defense requirements, capacities, or project timeline..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-red text-white font-bold text-sm hover:bg-brand-red-dark transition shadow-red-glow disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Submitting Request...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Submit Official Quote Request
                        </>
                      )}
                    </button>
                    <a
                      href={getWhatsAppProductUrl(form.productName || productName, productSku)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366] text-white font-bold text-sm hover:opacity-95 transition"
                    >
                      <MessageSquare className="w-4 h-4" />
                      WhatsApp Direct
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
