'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Download,
  FileText,
  Loader2,
  MessageSquare,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { Product } from '@/types/catalog';
import { COMPANY, getWhatsAppProductUrl } from '@/lib/constants';
import { submitInquiry } from '@/lib/api';
import { Reveal } from '@/components/motion/MotionPrimitives';
import ProductCard from './ProductCard';
import { useQuoteModal } from '@/components/layout/AppShell';

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export default function ProductDetailClient({ product, related }: ProductDetailClientProps) {
  const { openQuoteModal } = useQuoteModal();
  const [activeTab, setActiveTab] = useState<'specs' | 'features'>('specs');

  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    quantity: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; text: string; refId?: string } | null>(null);

  const handleDownloadDatasheet = () => {
    const specsLines = Object.entries(product.specifications)
      .map(([k, v]) => `- ${k}: ${v}`)
      .join('\n');

    const content = [
      `================================================================`,
      `${COMPANY.name} — TECHNICAL PRODUCT DATASHEET`,
      `================================================================`,
      `Product Name : ${product.name}`,
      `SKU          : ${product.sku}`,
      `Division     : ${product.categoryName}`,
      `Availability : ${product.availability}`,
      `Certifications: ${product.certifications.join(', ')}`,
      ``,
      `OVERVIEW:`,
      product.description,
      ``,
      `KEY ENGINEERING HIGHLIGHTS:`,
      product.highlights.map((h) => `* ${h}`).join('\n'),
      ``,
      `TECHNICAL SPECIFICATIONS:`,
      specsLines,
      ``,
      `----------------------------------------------------------------`,
      `Sales & Engineering Support: ${COMPANY.email} | ${COMPANY.phone}`,
      `Address: ${COMPANY.address}`,
      `================================================================`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${product.sku}-${product.slug}-datasheet.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);
    try {
      const res = await submitInquiry({
        ...form,
        productName: product.name,
        productSku: product.sku,
        inquiryType: 'Product Detail Direct Order / Quote',
      });
      if (res.success) {
        setResult({
          ok: true,
          text: res.message || 'Quote request submitted!',
          refId: res.data?.referenceId,
        });
        setForm({ name: '', company: '', email: '', phone: '', quantity: '', message: '' });
      } else {
        setResult({ ok: false, text: res.error || 'Submission failed.' });
      }
    } catch {
      setResult({
        ok: false,
        text: `Unable to reach API. Contact ${COMPANY.email} or WhatsApp ${COMPANY.phone}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="bg-brand-surface border-b border-zinc-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3 text-xs font-semibold">
          <div className="flex items-center gap-2 text-zinc-500">
            <Link href="/" className="hover:text-brand-red">
              Home
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-brand-red">
              Products
            </Link>
            <span>/</span>
            <Link
              href={`/products?category=${product.categorySlug}`}
              className="hover:text-brand-red"
            >
              {product.categoryName}
            </Link>
            <span>/</span>
            <span className="text-brand-black font-bold truncate max-w-[220px]">
              {product.sku}
            </span>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-brand-black hover:text-brand-red font-bold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Catalog
          </Link>
        </div>
      </div>

      {/* Main Product Showcase */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Image Viewer */}
            <Reveal direction="left" className="lg:col-span-6">
              <div className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-brand-charcoal border border-zinc-200 shadow-lg">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-brand-black/85 text-white text-xs font-mono font-bold border border-white/15">
                  SKU: {product.sku}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {product.certifications.map((cert) => (
                  <span
                    key={cert}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-surface border border-zinc-200 text-xs font-bold text-brand-black"
                  >
                    <Award className="w-4 h-4 text-brand-red" />
                    {cert}
                  </span>
                ))}
              </div>
            </Reveal>

            {/* Product Summary & Direct Actions */}
            <Reveal direction="right" className="lg:col-span-6 space-y-5">
              <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-brand-red">
                {product.categoryName}
              </span>
              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-brand-black leading-tight">
                {product.name}
              </h1>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                <ShieldCheck className="w-4 h-4" />
                {product.availability}
              </div>

              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                {product.description}
              </p>

              {/* CTA Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => openQuoteModal(product.name, product.sku)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-brand-red text-white font-bold text-sm hover:bg-brand-red-dark transition shadow-red-glow"
                >
                  <FileText className="w-4 h-4" />
                  Request Quote / Inquire Now
                </button>
                <a
                  href={getWhatsAppProductUrl(product.name, product.sku)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#25D366] text-white font-bold text-sm hover:opacity-95 transition"
                >
                  <MessageSquare className="w-4 h-4" />
                  Direct WhatsApp Order
                </a>
              </div>

              <button
                onClick={handleDownloadDatasheet}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-zinc-300 text-brand-black font-bold text-xs hover:border-brand-black hover:bg-zinc-50 transition"
              >
                <Download className="w-4 h-4 text-brand-red" />
                Download Technical Datasheet ({product.sku})
              </button>

              {/* Interactive Tabs */}
              <div className="pt-4">
                <div className="flex border-b border-zinc-200 gap-6">
                  <button
                    onClick={() => setActiveTab('specs')}
                    className={`pb-3 text-sm font-bold border-b-2 transition ${
                      activeTab === 'specs'
                        ? 'border-brand-red text-brand-red'
                        : 'border-transparent text-zinc-500 hover:text-brand-black'
                    }`}
                  >
                    Technical Specifications
                  </button>
                  <button
                    onClick={() => setActiveTab('features')}
                    className={`pb-3 text-sm font-bold border-b-2 transition ${
                      activeTab === 'features'
                        ? 'border-brand-red text-brand-red'
                        : 'border-transparent text-zinc-500 hover:text-brand-black'
                    }`}
                  >
                    Key Features & Compliance
                  </button>
                </div>

                {activeTab === 'specs' ? (
                  <div className="mt-4 border border-zinc-200 rounded-xl overflow-hidden">
                    <table className="w-full text-sm">
                      <tbody>
                        {Object.entries(product.specifications).map(([key, val], idx) => (
                          <tr
                            key={key}
                            className={idx % 2 === 0 ? 'bg-brand-surface' : 'bg-white'}
                          >
                            <td className="px-4 py-3 font-bold text-zinc-700 w-2/5 border-b border-zinc-100">
                              {key}
                            </td>
                            <td className="px-4 py-3 text-brand-black border-b border-zinc-100">
                              {val}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <ul className="mt-4 space-y-2.5">
                    {product.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-brand-surface text-sm text-zinc-800"
                      >
                        <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Direct Order / Request Quote Form */}
      <section className="py-14 bg-brand-surface border-y border-zinc-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-zinc-200 p-6 sm:p-8 shadow-sm">
            <h2 className="font-display text-2xl font-extrabold text-brand-black">
              Order / Request Quote for {product.sku}
            </h2>
            <p className="text-sm text-zinc-600 mt-1">
              Submit your required quantity and delivery location for a formal commercial proposal.
            </p>

            <form onSubmit={handleOrderSubmit} className="mt-6 space-y-4">
              {result && (
                <div
                  className={`p-4 rounded-xl text-sm font-medium ${
                    result.ok
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-red-50 text-red-700 border border-red-200'
                  }`}
                >
                  {result.text}
                  {result.refId && (
                    <span className="block font-mono text-xs font-bold mt-1">
                      Ref: {result.refId}
                    </span>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Full Name *"
                  className="w-full px-4 py-3 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-brand-red"
                />
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="Company / Contractor Name"
                  className="w-full px-4 py-3 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-brand-red"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Email Address *"
                  className="w-full px-4 py-3 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-brand-red"
                />
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="Phone / WhatsApp *"
                  className="w-full px-4 py-3 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-brand-red"
                />
                <input
                  type="text"
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  placeholder="Required Quantity"
                  className="w-full px-4 py-3 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-brand-red"
                />
              </div>

              <textarea
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Project location, certification requirements, or technical notes..."
                className="w-full px-4 py-3 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-brand-red"
              />

              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-3.5 rounded-xl bg-brand-red text-white font-bold text-sm hover:bg-brand-red-dark transition shadow-red-glow inline-flex items-center gap-2 disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit Product Quote Request
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="py-14 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-black mb-8">
              Related Equipment in {product.categoryName}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  onRequestQuote={(p) => openQuoteModal(p.name, p.sku)}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
