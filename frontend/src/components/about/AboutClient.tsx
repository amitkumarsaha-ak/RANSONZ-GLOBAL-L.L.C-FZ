'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Globe2,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY } from '@/lib/constants';
import {
  AnimatedCounter,
  HeadingReveal,
  ImageReveal,
  ParallaxBanner,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';
import { useQuoteModal } from '@/components/layout/AppShell';

const MILESTONES = [
  { label: 'Certified Fire & Safety SKUs', value: 42, suffix: '+' },
  { label: 'Specialized Equipment Divisions', value: 9, suffix: '' },
  { label: 'Global Compliance Standards', value: 15, suffix: '+' },
  { label: 'GCC & International Export Reach', value: 24, suffix: '/7' },
];

const STANDARDS = [
  {
    code: 'UL & FM Global',
    desc: 'Underwriters Laboratories & FM Approved pumps, valves, sprinklers, and suppression hardware.',
  },
  {
    code: 'NFPA Standards',
    desc: 'Engineered alignment with NFPA 10, 11, 12, 13, 17A, 20, 72, 80, 92, and 2001.',
  },
  {
    code: 'LPCB & BS EN',
    desc: 'Loss Prevention Certification Board, EN3, EN54, EN469, and BS 476 fire-rated assemblies.',
  },
  {
    code: 'UAE Civil Defense',
    desc: 'Full technical submittal packages ready for Dubai Civil Defense & GCC municipality approvals.',
  },
];

export default function AboutClient() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <div className="bg-white">
      {/* Hero */}
      <ParallaxBanner
        imageUrl="https://images.unsplash.com/photo-1769695832228-ab959c7c7e0d?auto=format&fit=crop&w=1600&q=80"
        alt="RANSONZ GLOBAL Industrial Operations"
        className="py-20 lg:py-28 text-white"
        overlayClassName="bg-gradient-to-r from-brand-black/95 via-brand-black/85 to-brand-black/60"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal direction="left" className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-red/20 border border-brand-red/40 text-xs font-bold uppercase tracking-wider text-brand-red-light mb-5">
              <Building2 className="w-3.5 h-3.5 text-brand-red" />
              Headquartered in Meydan, Dubai, UAE
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold leading-tight">
              About {COMPANY.name}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed">
              A premier B2B supplier of engineered fire protection, life safety, flood defense,
              and industrial firefighting solutions serving UAE, GCC, and international critical
              infrastructure.
            </p>
          </Reveal>
        </div>
      </ParallaxBanner>

      {/* Animated Milestone Counters */}
      <section className="bg-brand-charcoal text-white py-12 border-b-4 border-brand-red">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {MILESTONES.map((m) => (
              <div key={m.label} className="space-y-1">
                <div className="font-display text-4xl sm:text-5xl font-extrabold text-brand-red">
                  <AnimatedCounter target={m.value} suffix={m.suffix} />
                </div>
                <p className="text-xs sm:text-sm font-semibold text-zinc-300">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Overview */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal direction="left" className="lg:col-span-6 space-y-5">
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand-red">
              Who We Are
            </span>
            <HeadingReveal>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-black">
                Product-First Fire & Life Safety Supply from Dubai to the World
              </h2>
            </HeadingReveal>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              Operating from <strong>{COMPANY.address}</strong>, {COMPANY.name} bridges global
              fire-engineering manufacturers with MEP contractors, oil & gas operators, maritime
              ports, civil defense agencies, and commercial developers.
            </p>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              Unlike service-only agencies, our core strength is immediate, certified product
              availability—spanning 9 specialized equipment divisions from portable extinguishers
              and UL/FM fire pump skids to PFAS-free F3 foam concentrates, fire-rated doors,
              rescue drones, and ELV security systems.
            </p>

            <div className="pt-2 space-y-2.5 text-sm">
              {[
                'Direct B2B wholesale & project BOQ pricing',
                'Full technical submittals, test certificates & datasheets',
                'Rapid UAE & GCC logistics with dedicated WhatsApp sales desk',
              ].map((point) => (
                <div key={point} className="flex items-center gap-2.5 font-semibold text-zinc-800">
                  <CheckCircle2 className="w-5 h-5 text-brand-red shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-red text-white font-bold text-sm hover:bg-brand-red-dark transition shadow-red-glow"
              >
                Explore 9 Equipment Divisions
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                onClick={() => openQuoteModal()}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-zinc-300 text-brand-black font-bold text-sm hover:border-brand-black transition"
              >
                Request Company Profile / Quote
              </button>
            </div>
          </Reveal>

          <ImageReveal className="lg:col-span-6">
            <div className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-zinc-200">
              <Image
                src="https://images.unsplash.com/photo-1769695832195-dfe7e9f36980?auto=format&fit=crop&w=1200&q=80"
                alt="Industrial Fire Pumping and Safety Systems"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-red">
                    Dubai Headquarters
                  </p>
                  <p className="text-sm font-semibold">{COMPANY.address}</p>
                </div>
              </div>
            </div>
          </ImageReveal>
        </div>
      </section>

      {/* Quality Assurance & Compliance */}
      <section className="py-16 lg:py-20 bg-brand-surface border-t border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand-red">
              Zero-Compromise Compliance
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-black mt-1">
              Quality Assurance & International Standards
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STANDARDS.map((item) => (
              <StaggerItem key={item.code}>
                <div className="bg-white p-6 rounded-2xl border border-zinc-200 h-full shadow-sm hover:border-brand-red/50 hover:-translate-y-1.5 hover:shadow-card-hover transition-all duration-300 group">
                  <div className="w-11 h-11 rounded-xl bg-brand-red-light text-brand-red flex items-center justify-center mb-4 group-hover:bg-brand-red group-hover:text-white transition-colors duration-300">
                    <Award className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-extrabold text-brand-black">{item.code}</h3>
                  <p className="text-xs text-zinc-600 mt-2 leading-relaxed">{item.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="mt-12 bg-brand-black text-white rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-brand-red text-white shrink-0">
                <Globe2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Ready to Partner on Your Next Project?</h3>
                <p className="text-sm text-zinc-300 mt-1">
                  Contact our Meydan, Dubai sales & engineering team for fast BOQ quotations.
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-xl bg-brand-red text-white font-bold text-sm hover:bg-brand-red-dark transition shrink-0 inline-flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              Contact Us Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
