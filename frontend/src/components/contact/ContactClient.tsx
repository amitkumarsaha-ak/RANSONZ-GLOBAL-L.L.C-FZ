'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { COMPANY, getWhatsAppProductUrl } from '@/lib/constants';
import { submitInquiry } from '@/lib/api';
import { HeadingReveal, Reveal, StaggerGrid, StaggerItem } from '@/components/motion/MotionPrimitives';

export default function ContactClient() {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    productName: '',
    quantity: '',
    projectLocation: 'Dubai, UAE',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    ok: boolean;
    text: string;
    refId?: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);
    try {
      const res = await submitInquiry({
        ...form,
        inquiryType: 'Contact & Bulk Quote Page',
      });
      if (res.success) {
        setResult({
          ok: true,
          text:
            res.message ||
            'Your bulk quote inquiry has been received by RANSONZ GLOBAL L.L.C-FZ.',
          refId: res.data?.referenceId,
        });
        setForm({
          name: '',
          company: '',
          email: '',
          phone: '',
          productName: '',
          quantity: '',
          projectLocation: 'Dubai, UAE',
          message: '',
        });
      } else {
        setResult({ ok: false, text: res.error || 'Please check required fields.' });
      }
    } catch {
      setResult({
        ok: false,
        text: `Unable to reach API server. Please email ${COMPANY.email} or WhatsApp ${COMPANY.phone}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-brand-surface min-h-screen">
      {/* Header */}
      <div className="bg-brand-black text-white border-b-4 border-brand-red py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal direction="left">
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand-red">
              Dubai B2B Sales & Engineering Desk
            </span>
            <HeadingReveal delay={0.06}>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold mt-2">
                Contact & Bulk Quote Request
              </h1>
            </HeadingReveal>
            <p className="text-sm sm:text-base text-zinc-300 mt-3 max-w-2xl">
              Reach {COMPANY.name} at Meydan Grandstand, Dubai for formal quotations, BOQ pricing,
              technical submittals, and urgent equipment dispatch.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Direct Action Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <StaggerGrid staggerDelay={0.08} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StaggerItem>
            <a
              href={`tel:${COMPANY.phoneRaw}`}
              className="block h-full bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm hover:border-brand-red hover:-translate-y-1 hover:shadow-card-hover transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-red-light text-brand-red flex items-center justify-center mb-3 group-hover:bg-brand-red group-hover:text-white transition">
                <Phone className="w-5 h-5" />
              </div>
              <p className="text-xs font-bold uppercase text-zinc-500">Click to Call</p>
              <p className="text-base font-extrabold text-brand-black mt-0.5">{COMPANY.phone}</p>
            </a>
          </StaggerItem>

          <StaggerItem>
            <a
              href={getWhatsAppProductUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm hover:border-[#25D366] hover:-translate-y-1 hover:shadow-card-hover transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#25D366] flex items-center justify-center mb-3 group-hover:bg-[#25D366] group-hover:text-white transition">
                <MessageSquare className="w-5 h-5" />
              </div>
              <p className="text-xs font-bold uppercase text-zinc-500">WhatsApp Direct</p>
              <p className="text-base font-extrabold text-brand-black mt-0.5">Chat with Sales</p>
            </a>
          </StaggerItem>

          <StaggerItem>
            <a
              href={`mailto:${COMPANY.email}`}
              className="block h-full bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm hover:border-brand-red hover:-translate-y-1 hover:shadow-card-hover transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-red-light text-brand-red flex items-center justify-center mb-3 group-hover:bg-brand-red group-hover:text-white transition">
                <Mail className="w-5 h-5" />
              </div>
              <p className="text-xs font-bold uppercase text-zinc-500">Email Inquiries</p>
              <p className="text-base font-extrabold text-brand-black mt-0.5 break-all">
                {COMPANY.email}
              </p>
            </a>
          </StaggerItem>

          <StaggerItem>
            <div className="h-full bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm hover:border-zinc-300 hover:-translate-y-1 hover:shadow-card-hover transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 text-brand-black flex items-center justify-center mb-3">
                <Clock className="w-5 h-5" />
              </div>
              <p className="text-xs font-bold uppercase text-zinc-500">Business Hours</p>
              <p className="text-sm font-extrabold text-brand-black mt-0.5">
                {COMPANY.workingHours}
              </p>
            </div>
          </StaggerItem>
        </StaggerGrid>
      </section>

      {/* Form & Map */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form */}
          <Reveal direction="left" className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-zinc-200 p-6 sm:p-8 shadow-sm">
              <h2 className="font-display text-2xl font-extrabold text-brand-black">
                Submit Bulk Quote / Project Inquiry
              </h2>
              <p className="text-sm text-zinc-600 mt-1">
                Connected directly to our inquiry desk. Receive a reference ID immediately upon
                submission.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {result && (
                  <div
                    className={`p-4 rounded-xl text-sm font-medium flex items-start gap-2.5 ${
                      result.ok
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-red-50 text-red-700 border border-red-200'
                    }`}
                  >
                    {result.ok && <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />}
                    <div>
                      <p>{result.text}</p>
                      {result.refId && (
                        <p className="font-mono text-xs font-bold mt-1">
                          Reference ID: {result.refId}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your Name"
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-brand-red"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-700 mb-1">
                      Company Name
                    </label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Company / Organization"
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-brand-red"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@company.ae"
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-brand-red"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-700 mb-1">
                      Phone / WhatsApp *
                    </label>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+971 50 XXX XXXX"
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-brand-red"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-zinc-700 mb-1">
                      Equipment / Product Interest
                    </label>
                    <input
                      type="text"
                      value={form.productName}
                      onChange={(e) => setForm({ ...form, productName: e.target.value })}
                      placeholder="e.g. Fire Pumps, Clean Agent, Extinguishers"
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-brand-red"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-700 mb-1">
                      Quantity
                    </label>
                    <input
                      type="text"
                      value={form.quantity}
                      onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                      placeholder="e.g. 100 Units"
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-brand-red"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 mb-1">
                    Project / Delivery Location
                  </label>
                  <input
                    type="text"
                    value={form.projectLocation}
                    onChange={(e) => setForm({ ...form, projectLocation: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-brand-red"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 mb-1">
                    BOQ Details / Technical Message
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share required specifications, certifications (UL/FM/LPCB/Civil Defense), or delivery schedule..."
                    className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-brand-red"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-xl bg-brand-red text-white font-bold text-sm hover:bg-brand-red-dark transition shadow-red-glow flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting Inquiry...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Bulk Quote Inquiry
                    </>
                  )}
                </button>
              </form>
            </div>
          </Reveal>

          {/* Office Address & Embedded Google Map */}
          <Reveal direction="right" className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-brand-red text-white shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-brand-black">
                    {COMPANY.name}
                  </h3>
                  <p className="text-sm text-zinc-600 mt-1 leading-relaxed">{COMPANY.address}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden shadow-sm">
              <iframe
                title="RANSONZ GLOBAL L.L.C-FZ Meydan Grandstand Dubai Map"
                src="https://www.google.com/maps?q=Meydan+Grandstand,+Nad+Al+Sheba,+Dubai,+UAE&output=embed"
                width="100%"
                height="400"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
