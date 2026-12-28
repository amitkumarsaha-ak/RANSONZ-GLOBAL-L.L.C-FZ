'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  FileText,
  MessageSquare,
  ShieldCheck,
  X,
} from 'lucide-react';
import { Product } from '@/types/catalog';
import { getWhatsAppProductUrl } from '@/lib/constants';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onRequestQuote: (product: Product) => void;
}

export default function QuickViewModal({
  product,
  onClose,
  onRequestQuote,
}: QuickViewModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'specs'>('overview');

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-zinc-200 overflow-hidden max-h-[90vh] flex flex-col md:flex-row"
          >
            <button
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 text-brand-black hover:bg-brand-red hover:text-white transition shadow-md"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Image */}
            <div className="md:w-5/12 relative bg-brand-charcoal min-h-[260px] md:min-h-[460px]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5">
                {product.certifications.slice(0, 4).map((cert) => (
                  <span
                    key={cert}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-brand-black/85 text-white text-[11px] font-semibold border border-white/15"
                  >
                    <Award className="w-3 h-3 text-brand-red" />
                    {cert}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Content */}
            <div className="md:w-7/12 p-6 md:p-7 overflow-y-auto flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red">
                  <span>{product.categoryName}</span>
                  <span>•</span>
                  <span className="text-zinc-500 font-mono">{product.sku}</span>
                </div>

                <h3 className="text-xl md:text-2xl font-extrabold text-brand-black mt-2 leading-snug">
                  {product.name}
                </h3>

                <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {product.availability}
                </div>

                {/* Interactive Tabs */}
                <div className="mt-5 flex border-b border-zinc-200 gap-6">
                  <button
                    onClick={() => setActiveTab('overview')}
                    className={`pb-2.5 text-sm font-bold border-b-2 transition ${
                      activeTab === 'overview'
                        ? 'border-brand-red text-brand-red'
                        : 'border-transparent text-zinc-500 hover:text-brand-black'
                    }`}
                  >
                    Highlights & Overview
                  </button>
                  <button
                    onClick={() => setActiveTab('specs')}
                    className={`pb-2.5 text-sm font-bold border-b-2 transition ${
                      activeTab === 'specs'
                        ? 'border-brand-red text-brand-red'
                        : 'border-transparent text-zinc-500 hover:text-brand-black'
                    }`}
                  >
                    Technical Specifications
                  </button>
                </div>

                {activeTab === 'overview' ? (
                  <div className="mt-4 space-y-4">
                    <p className="text-sm text-zinc-600 leading-relaxed">{product.description}</p>
                    <ul className="space-y-2">
                      {product.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-zinc-800">
                          <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="mt-4 border border-zinc-200 rounded-xl overflow-hidden">
                    <table className="w-full text-sm">
                      <tbody>
                        {Object.entries(product.specifications).map(([key, val], idx) => (
                          <tr
                            key={key}
                            className={idx % 2 === 0 ? 'bg-zinc-50' : 'bg-white'}
                          >
                            <td className="px-3.5 py-2.5 font-semibold text-zinc-700 w-2/5 border-b border-zinc-100">
                              {key}
                            </td>
                            <td className="px-3.5 py-2.5 text-zinc-900 border-b border-zinc-100">
                              {val}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="mt-6 pt-5 border-t border-zinc-200 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    onClose();
                    onRequestQuote(product);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-brand-red text-white font-bold text-sm hover:bg-brand-red-dark transition shadow-red-glow"
                >
                  <FileText className="w-4 h-4" />
                  Request Quote / Inquire Now
                </button>
                <a
                  href={getWhatsAppProductUrl(product.name, product.sku)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366] text-white font-bold text-sm hover:opacity-95 transition"
                >
                  <MessageSquare className="w-4 h-4" />
                  WhatsApp Order / Inquiry
                </a>
              </div>

              <Link
                href={`/products/${product.slug}`}
                onClick={onClose}
                className="mt-3 inline-flex items-center justify-center gap-1.5 text-xs font-bold text-brand-black hover:text-brand-red transition"
              >
                Open Full Product Datasheet & Details
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
