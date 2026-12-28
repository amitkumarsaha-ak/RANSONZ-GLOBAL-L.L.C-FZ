'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Eye,
  FileText,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import { Product } from '@/types/catalog';
import { getWhatsAppProductUrl } from '@/lib/constants';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
  onRequestQuote?: (product: Product) => void;
  layout?: 'grid' | 'list';
}

export default function ProductCard({
  product,
  onQuickView,
  onRequestQuote,
  layout = 'grid',
}: ProductCardProps) {
  const whatsappUrl = getWhatsAppProductUrl(product.name, product.sku);

  if (layout === 'list') {
    return (
      <motion.div
        whileHover={{ y: -2 }}
        className="group bg-white rounded-2xl border border-zinc-200 hover:border-brand-red/50 hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col md:flex-row"
      >
        <div className="md:w-72 shrink-0 relative h-56 md:h-auto overflow-hidden bg-brand-charcoal">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.08]"
            sizes="(max-width: 768px) 100vw, 288px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black/60 via-transparent to-transparent" />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-brand-black/85 text-white text-[11px] font-mono font-semibold border border-white/15">
            {product.sku}
          </span>
        </div>

        <div className="p-6 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-red">
                {product.categoryName}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {product.certifications.slice(0, 3).map((cert) => (
                  <span
                    key={cert}
                    className="px-2 py-0.5 rounded bg-zinc-100 text-zinc-800 text-[11px] font-semibold border border-zinc-200"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>

            <Link href={`/products/${product.slug}`}>
              <h3 className="text-lg font-extrabold text-brand-black mt-2 group-hover:text-brand-red transition-colors">
                {product.name}
              </h3>
            </Link>

            <p className="text-sm text-zinc-600 mt-2 line-clamp-2">{product.shortDescription}</p>

            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-zinc-700">
              {product.highlights.slice(0, 2).map((h) => (
                <span key={h} className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-red shrink-0" />
                  {h}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-zinc-100 flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => onRequestQuote?.(product)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand-red text-white text-xs font-bold hover:bg-brand-red-dark transition shadow-sm"
            >
              <FileText className="w-3.5 h-3.5" />
              Request Quote / Inquire Now
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#25D366] text-white text-xs font-bold hover:opacity-95 transition"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Direct WhatsApp Order
            </a>
            {onQuickView && (
              <button
                onClick={() => onQuickView(product)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-zinc-300 text-zinc-800 text-xs font-bold hover:border-brand-black transition"
              >
                <Eye className="w-3.5 h-3.5" />
                Quick View
              </button>
            )}
            <Link
              href={`/products/${product.slug}`}
              className="ml-auto inline-flex items-center gap-1 text-xs font-bold text-brand-black hover:text-brand-red transition"
            >
              Specs
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="group bg-white rounded-lg border border-zinc-200 border-t-2 border-t-transparent hover:border-zinc-300 hover:border-t-brand-red hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col h-full"
    >
      {/* Image Container with 1.08 zoom (0.5s ease-in-out) + subtle overlay */}
      <div className="relative h-56 overflow-hidden bg-brand-charcoal">
        <Link href={`/products/${product.slug}`} className="block w-full h-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-[1.08]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </Link>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black/85 via-brand-black/25 to-transparent group-hover:from-brand-black/95 group-hover:via-brand-black/40 transition-colors duration-500 pointer-events-none" />

        {/* SKU & Quick View */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className="px-2.5 py-1 rounded bg-brand-black/90 text-white text-[10px] font-mono font-bold tracking-wider border border-white/15">
            {product.sku}
          </span>
          {onQuickView && (
            <button
              onClick={() => onQuickView(product)}
              title="Quick View Specifications"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/95 text-brand-black text-[10px] uppercase tracking-wider font-extrabold hover:bg-brand-red hover:text-white transition shadow-sm"
            >
              <Eye className="w-3 h-3" />
              Quick View
            </button>
          )}
        </div>

        {/* Certification Badges */}
        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1">
          {product.certifications.slice(0, 3).map((cert) => (
            <span
              key={cert}
              className="px-2 py-0.5 rounded-sm bg-brand-red text-white text-[10px] font-extrabold uppercase tracking-wider"
            >
              {cert}
            </span>
          ))}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-red line-clamp-1">
            {product.categoryName}
          </span>

          <Link href={`/products/${product.slug}`}>
            <h3 className="font-display text-lg font-extrabold text-brand-black mt-1 leading-snug line-clamp-2 group-hover:text-brand-red transition-colors">
              {product.name}
            </h3>
          </Link>

          <p className="text-xs text-zinc-600 mt-2 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>

          <div className="mt-3 pt-3 border-t border-zinc-100 space-y-1.5">
            {product.highlights.slice(0, 2).map((item) => (
              <div key={item} className="flex items-start gap-1.5 text-[11px] text-zinc-700">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-red shrink-0 mt-0.5" />
                <span className="line-clamp-1">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* B2B Conversion Buttons */}
        <div className="mt-5 pt-4 border-t border-zinc-100 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onRequestQuote?.(product)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded bg-brand-red text-white text-[11px] uppercase tracking-wider font-extrabold hover:bg-brand-red-dark transition shadow-sm"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span>Request Quote</span>
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded bg-[#25D366] text-white text-[11px] uppercase tracking-wider font-extrabold hover:opacity-95 transition"
            >
              <MessageSquare className="w-3.5 h-3.5 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>
          <Link
            href={`/products/${product.slug}`}
            className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 text-[11px] uppercase tracking-wider font-extrabold text-brand-black hover:text-brand-red transition"
          >
            <span>View Technical Datasheet</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
