'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import {
  ArrowRight,
  Award,
  BellRing,
  Building2,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  DoorClosed,
  Droplets,
  Flame,
  Gauge,
  Globe2,
  Loader2,
  MapPin,
  MessageSquare,
  Send,
  ShieldAlert,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react';
import { Category, Product } from '@/types/catalog';
import { COMPANY, getWhatsAppProductUrl } from '@/lib/constants';
import { submitInquiry } from '@/lib/api';
import {
  AnimatedCounter,
  HeadingReveal,
  ImageReveal,
  ParallaxBanner,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';
import ProductCard from '@/components/products/ProductCard';
import QuickViewModal from '@/components/products/QuickViewModal';
import { useQuoteModal } from '@/components/layout/AppShell';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Flame,
  Gauge,
  ShieldAlert,
  Droplets,
  Wrench,
  BellRing,
  DoorClosed,
  Truck,
  Camera,
};

const SECTORS = [
  {
    title: 'Oil, Gas & Petrochemical',
    subtitle: 'AR-AFFF/F3 foam systems, deluge skids, explosion-proof detectors & blast doors.',
    image:
      'https://images.unsplash.com/photo-1769695832228-ab959c7c7e0d?auto=format&fit=crop&w=1000&q=80',
    categorySlug: 'foam-equipment-concentrates',
  },
  {
    title: 'High-Rise & Commercial Towers',
    subtitle: 'UL/FM split-case fire pumps, landing valves, addressable FACPs & fire curtains.',
    image:
      'https://images.unsplash.com/photo-1769695832195-dfe7e9f36980?auto=format&fit=crop&w=1000&q=80',
    categorySlug: 'fire-pumps-controllers',
  },
  {
    title: 'Data Centers & Power Substations',
    subtitle: 'Residue-free FK-5-1-12 clean agent, aerosol BESS protection & VESDA-grade sensing.',
    image:
      'https://images.unsplash.com/photo-1773132500025-4465e723a1ab?auto=format&fit=crop&w=1000&q=80',
    categorySlug: 'fire-suppression-gas-systems',
  },
  {
    title: 'Aviation, Ports & Marine',
    subtitle: 'ARFF crash tenders, helideck foam monitors, CO2 total flooding & SS316 cabinets.',
    image:
      'https://images.unsplash.com/photo-1655747831846-947b50ac3e56?auto=format&fit=crop&w=1000&q=80',
    categorySlug: 'vehicles-flood-rescue-gear',
  },
  {
    title: 'Warehousing & Logistics Hubs',
    subtitle: 'ESFR sprinkler systems, natural smoke vents, rolling fire shutters & ELV CCTV.',
    image:
      'https://images.unsplash.com/photo-1757573538081-c469f75cdd7a?auto=format&fit=crop&w=1000&q=80',
    categorySlug: 'fire-doors-curtains-smoke',
  },
  {
    title: 'Civil Defense & Municipal Fleets',
    subtitle: 'Fire trucks, 4×4 flood rescue vehicles, inflatable barriers & EN 469 turnout gear.',
    image:
      'https://images.unsplash.com/photo-1633092228879-d6a88c22e7bc?auto=format&fit=crop&w=1000&q=80',
    categorySlug: 'vehicles-flood-rescue-gear',
  },
];

const GLOBAL_STATS = [
  { label: 'Projects Supplied Across GCC', value: 450, suffix: '+' },
  { label: 'Years of Industry Expertise', value: 15, suffix: '+' },
  { label: 'Certified Fire & Safety SKUs', value: 42, suffix: '+' },
  { label: 'Global Export Destinations', value: 18, suffix: '+' },
];

interface HomeClientProps {
  categories: Category[];
  featuredProducts: Product[];
}

export default function HomeClient({ categories, featuredProducts }: HomeClientProps) {
  const { openQuoteModal } = useQuoteModal();

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const [quoteForm, setQuoteForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    productName: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [quoteResult, setQuoteResult] = useState<{
    ok: boolean;
    text: string;
    refId?: string;
  } | null>(null);

  const handleQuickQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setQuoteResult(null);
    try {
      const res = await submitInquiry({
        ...quoteForm,
        inquiryType: 'Home Page Quick Quote',
      });
      if (res.success) {
        setQuoteResult({
          ok: true,
          text: res.message || 'Thank you! Our team will respond with a formal quotation.',
          refId: res.data?.referenceId,
        });
        setQuoteForm({
          name: '',
          company: '',
          email: '',
          phone: '',
          productName: '',
          message: '',
        });
      } else {
        setQuoteResult({ ok: false, text: res.error || 'Please check required fields.' });
      }
    } catch {
      setQuoteResult({
        ok: false,
        text: `Could not reach API. Email ${COMPANY.email} or WhatsApp ${COMPANY.phone}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* 1. FULLSCREEN VIDEO HERO (BRISTOL FIRE STYLE) */}
      <section className="relative h-screen min-h-[640px] max-h-[960px] flex items-center bg-brand-black text-white overflow-hidden">
        {/* Background Autoplay Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/hero-fire.mp4" type="video/mp4" />
        </video>

        {/* Subtle Dark Gradient Overlay for Crisp Typography */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />

        {/* Minimalist Bristol-Style Left Headline */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-16">
          <div className="max-w-xl">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-6xl lg:text-[64px] font-semibold uppercase tracking-tight leading-[1.08] text-white drop-shadow-sm"
            >
              ENGINEERED
              <br />
              FIRE SAFETY
              <br />
              SOLUTIONS
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8"
            >
              <Link
                href="/products"
                className="inline-flex items-center gap-3 px-6 py-3 rounded-none border border-white/50 bg-black/25 backdrop-blur-sm text-xs uppercase tracking-[0.2em] font-semibold text-white hover:bg-brand-red hover:border-brand-red transition-all duration-300 group"
              >
                Explore Solutions
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Subtle Bottom Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="hidden sm:flex flex-col items-center gap-2 absolute bottom-8 left-1/2 -translate-x-1/2 z-10 pointer-events-none"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] text-white/70 font-medium">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="w-px h-7 bg-gradient-to-b from-white/80 to-transparent"
          />
        </motion.div>
      </section>

      {/* 2. CERTIFICATIONS SHOWCASE STRIP */}
      <section id="certifications" className="bg-brand-charcoal text-white border-y-2 border-brand-red/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-8 bg-brand-red inline-block" />
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-brand-red">
                  International Approvals
                </p>
                <p className="text-sm font-extrabold uppercase tracking-wide text-white">
                  Certified &amp; Compliant Fire Engineering
                </p>
              </div>
            </div>
            <StaggerGrid
              staggerDelay={0.07}
              className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-wrap items-center gap-2.5 sm:gap-3"
            >
              {COMPANY.certifications.map((cert) => (
                <StaggerItem key={cert}>
                  <motion.div
                    whileHover={{ y: -3, scale: 1.03 }}
                    transition={{ duration: 0.2 }}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded bg-brand-black/80 border border-white/15 hover:border-brand-red/70 hover:bg-brand-black transition text-xs font-extrabold uppercase tracking-wider text-zinc-100"
                  >
                    <Award className="w-4 h-4 text-brand-red shrink-0" />
                    <span>{cert}</span>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 3. ABOUT US WITH SIDE-BY-SIDE IMAGE REVEAL */}
      <section className="py-16 lg:py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal direction="left" className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-1 bg-brand-red inline-block" />
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-brand-red">
                <Building2 className="w-3.5 h-3.5" />
                About {COMPANY.name}
              </span>
            </div>
            <HeadingReveal>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-black uppercase tracking-tight leading-[1.08]">
                Dubai’s Product-First Fire Protection &amp; Life Safety Partner
              </h2>
            </HeadingReveal>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              Headquartered at <strong>{COMPANY.address}</strong>, {COMPANY.name} supplies
              certified firefighting, suppression, pumping, flood defense, and ELV life-safety
              equipment to MEP contractors, oil &amp; gas operators, and civil defense projects.
            </p>
            <StaggerGrid staggerDelay={0.08} className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm">
              {[
                'UL, FM, LPCB & NFPA Certified Gear',
                'Ready Dubai Stock & GCC Export',
                'Turnkey BOQ & Submittal Support',
                'Direct WhatsApp & B2B Sales Desk',
              ].map((point) => (
                <StaggerItem key={point}>
                  <motion.div
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-2.5 p-2.5 rounded bg-brand-surface border-l-2 border-brand-red font-bold text-xs text-zinc-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0" />
                    <span>{point}</span>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerGrid>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded bg-brand-black text-white font-extrabold text-xs uppercase tracking-wider hover:bg-brand-red transition"
              >
                Explore Our Company
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <button
                onClick={() => openQuoteModal()}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded border-2 border-brand-black text-brand-black font-extrabold text-xs uppercase tracking-wider hover:bg-brand-black hover:text-white transition"
              >
                Request BOQ Quote
              </button>
            </div>
          </Reveal>

          <ImageReveal className="lg:col-span-6 relative">
            <div className="group relative aspect-[4/3] rounded-lg overflow-hidden shadow-2xl border border-zinc-200">
              <Image
                src="https://images.unsplash.com/photo-1769695832195-dfe7e9f36980?auto=format&fit=crop&w=1200&q=80"
                alt="RANSONZ GLOBAL Industrial Fire Pump Engineering"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-brand-black/25 to-transparent" />
              <motion.div
                whileHover={{ scale: 1.06 }}
                className="absolute top-4 right-4 bg-brand-red text-white px-4 py-3 rounded shadow-lg text-center"
              >
                <span className="block font-display text-2xl font-extrabold leading-none">15+</span>
                <span className="block text-[10px] font-bold uppercase tracking-wider mt-1">
                  Years Excellence
                </span>
              </motion.div>
              <div className="absolute bottom-5 left-5 right-5 text-white flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-widest text-brand-red">
                    Meydan Grandstand • Dubai, UAE
                  </p>
                  <p className="text-sm font-semibold">{COMPANY.address}</p>
                </div>
              </div>
            </div>
          </ImageReveal>
        </div>
      </section>

      {/* 4. CORE PRODUCTS GRID (STAGGERED 120ms DELAY) */}
      <section className="py-16 lg:py-20 bg-brand-surface border-t border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <Reveal direction="left">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-10 h-1 bg-brand-red inline-block" />
                <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-red">
                  Direct B2B Equipment Supply
                </span>
              </div>
              <HeadingReveal>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-black uppercase tracking-tight">
                  Core Fire &amp; Safety Products
                </h2>
              </HeadingReveal>
              <p className="text-sm text-zinc-600 mt-2 max-w-xl">
                Fire Pumps, Extinguishers, Alarm Systems, Clean Agent Suppression, Hydrants &amp;
                Fire Doors—ready for instant quotation and WhatsApp ordering.
              </p>
            </Reveal>

            <Reveal direction="right">
              <Link
                href="/products"
                className="group inline-flex items-center gap-2 px-5 py-3 rounded bg-brand-red text-white text-xs uppercase tracking-wider font-extrabold hover:bg-brand-red-dark transition shadow-red-glow"
              >
                View All 42+ Products
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <StaggerGrid
            staggerDelay={0.12}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {featuredProducts.slice(0, 8).map((product) => (
              <StaggerItem key={product.id}>
                <ProductCard
                  product={product}
                  onQuickView={(p) => setQuickViewProduct(p)}
                  onRequestQuote={(p) => openQuoteModal(p.name, p.sku)}
                />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. INTERACTIVE 9-CATEGORY VISUAL GRID */}
      <section className="py-16 lg:py-20 bg-white border-t border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand-red">
              Complete Product Architecture
            </span>
            <HeadingReveal delay={0.08}>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-black mt-1">
                9 Specialized Fire &amp; Safety Divisions
              </h2>
            </HeadingReveal>
            <p className="text-sm text-zinc-600 mt-2">
              Select any division below to filter our certified B2B catalog and request project
              quotations.
            </p>
          </Reveal>

          <StaggerGrid
            staggerDelay={0.1}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {categories.map((cat) => {
              const IconComp = ICON_MAP[cat.iconName] || Flame;
              return (
                <StaggerItem key={cat.id}>
                  <Link
                    href={`/products?category=${cat.slug}`}
                    className="group block bg-white rounded-lg border border-zinc-200 border-b-2 border-b-transparent hover:border-zinc-300 hover:border-b-brand-red hover:shadow-card-hover transition-all duration-300 overflow-hidden h-full"
                  >
                    <div className="relative h-44 overflow-hidden bg-brand-charcoal">
                      <Image
                        src={cat.image}
                        alt={cat.name}
                        fill
                        className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-[1.08]"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-black/85 via-brand-black/30 to-transparent group-hover:from-brand-black/90 transition-colors duration-500" />
                      <div className="absolute top-3.5 left-3.5 p-2.5 rounded bg-brand-red text-white shadow-md">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded bg-brand-black/85 text-white text-[11px] font-bold uppercase tracking-wider border border-white/15">
                        {cat.productCount} Products
                      </span>
                    </div>

                    <div className="p-5">
                      <h3 className="font-display text-lg font-extrabold text-brand-black group-hover:text-brand-red transition-colors">
                        {cat.name}
                      </h3>
                      <p className="text-xs text-zinc-600 mt-2 line-clamp-2 leading-relaxed">
                        {cat.description}
                      </p>
                      <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-extrabold text-brand-red">
                        <span>Explore Equipment</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                      </div>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 6. INDUSTRIES / SECTORS CAROUSEL (SWIPER) */}
      <section id="sectors" className="py-16 lg:py-20 bg-brand-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <Reveal direction="left">
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-red">
                Industries &amp; Sectors Served
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold mt-1">
                Engineered for High-Risk Environments
              </h2>
            </Reveal>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous sector"
                className="sector-prev p-2.5 rounded-xl bg-white/10 hover:bg-brand-red text-white border border-white/15 transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next sector"
                className="sector-next p-2.5 rounded-xl bg-white/10 hover:bg-brand-red text-white border border-white/15 transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <Swiper
            modules={[Autoplay, Navigation]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 4200, disableOnInteraction: false }}
            navigation={{
              prevEl: '.sector-prev',
              nextEl: '.sector-next',
            }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {SECTORS.map((sector) => (
              <SwiperSlide key={sector.title}>
                <Link
                  href={`/products?category=${sector.categorySlug}`}
                  className="group relative block h-80 rounded-lg overflow-hidden border border-white/15 hover:border-brand-red/70 transition-colors"
                >
                  <Image
                    src={sector.image}
                    alt={sector.title}
                    fill
                    className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-[1.08]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/55 to-transparent group-hover:from-brand-black/95 transition-colors duration-500" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <h3 className="text-lg font-extrabold text-white group-hover:text-brand-red transition-colors">
                      {sector.title}
                    </h3>
                    <p className="text-xs text-zinc-300 mt-1.5 line-clamp-2">{sector.subtitle}</p>
                    <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-brand-red">
                      <span>View Sector Equipment</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* 7. WHY CHOOSE US / GLOBAL PRESENCE (ANIMATED COUNTERS + TRUST BADGES) */}
      <section className="py-16 lg:py-20 bg-brand-charcoal text-white border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-brand-red">
              <Globe2 className="w-4 h-4" />
              Why Choose Us • Global Presence
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold mt-2">
              Trusted Across UAE, GCC &amp; International Projects
            </h2>
          </Reveal>

          <StaggerGrid staggerDelay={0.1} className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {GLOBAL_STATS.map((stat) => (
              <StaggerItem key={stat.label}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25 }}
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-red/60 hover:bg-white/[0.08] transition-colors text-center h-full"
                >
                  <div className="font-display text-4xl sm:text-5xl font-extrabold text-brand-red">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-zinc-300 mt-2">{stat.label}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <StaggerGrid staggerDelay={0.05} className="flex flex-wrap items-center justify-center gap-3">
            {COMPANY.certifications.map((badge) => (
              <StaggerItem key={badge}>
                <motion.span
                  whileHover={{ y: -2, scale: 1.03 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/15 hover:border-brand-red/60 transition text-xs font-bold text-zinc-100"
                >
                  <ShieldCheck className="w-4 h-4 text-brand-red" />
                  {badge}
                </motion.span>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 8. PARALLAX INDUSTRIAL CTA BANNER */}
      <ParallaxBanner
        imageUrl="https://images.unsplash.com/photo-1757573538081-c469f75cdd7a?auto=format&fit=crop&w=1600&q=80"
        alt="Industrial Fire Piping and Pumps"
        className="py-20 lg:py-24 text-white"
        overlayClassName="bg-gradient-to-r from-brand-black/95 via-brand-black/80 to-brand-red/45"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          <Reveal direction="left" className="max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand-red">
              MEP Contractors • Oil &amp; Gas • Civil Defense Projects
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold mt-2 leading-tight">
              Need a Turnkey BOQ Quote or Custom Containerized Fire Pump Package?
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 mt-3 leading-relaxed">
              Send your project schedule or Bill of Quantities to our Dubai engineering desk at
              Meydan Grandstand for fast commercial proposals and technical submittals.
            </p>
          </Reveal>

          <Reveal direction="right" className="flex flex-wrap gap-3 shrink-0">
            <button
              onClick={() => openQuoteModal()}
              className="px-6 py-3.5 rounded-xl bg-brand-red text-white font-bold text-sm hover:bg-brand-red-dark transition shadow-red-glow"
            >
              Submit BOQ / Quote Request
            </button>
            <Link
              href="/contact"
              className="px-6 py-3.5 rounded-xl bg-white text-brand-black font-bold text-sm hover:bg-zinc-100 transition"
            >
              Contact Dubai Office
            </Link>
          </Reveal>
        </div>
      </ParallaxBanner>

      {/* 9. QUICK QUOTE FORM SECTION */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal direction="left" className="lg:col-span-5 space-y-5">
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-red">
                Fast B2B Procurement
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-black">
                Request an Instant Equipment Quote
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Whether you require a single UL/FM pump skid, bulk foam concentrates, or full
                building fire alarm &amp; suppression packages, our sales engineers respond within
                hours.
              </p>
              <div className="space-y-3 pt-2 text-sm">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-red shrink-0" />
                  <span className="font-semibold text-zinc-800">
                    Direct Dubai, UAE &amp; GCC Export Logistics
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-red shrink-0" />
                  <span className="font-semibold text-zinc-800">
                    Complete UL / FM / LPCB / Civil Defense Documentation
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-red shrink-0" />
                  <span className="font-semibold text-zinc-800">
                    24/7 WhatsApp Support on {COMPANY.phone}
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" className="lg:col-span-7">
              <form
                onSubmit={handleQuickQuote}
                className="bg-brand-surface p-6 sm:p-8 rounded-2xl border border-zinc-200 shadow-sm space-y-4"
              >
                {quoteResult && (
                  <div
                    className={`p-4 rounded-xl text-sm font-medium ${
                      quoteResult.ok
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-red-50 text-red-700 border border-red-200'
                    }`}
                  >
                    {quoteResult.text}
                    {quoteResult.refId && (
                      <span className="block mt-1 font-mono text-xs font-bold">
                        Ref: {quoteResult.refId}
                      </span>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    value={quoteForm.name}
                    onChange={(e) => setQuoteForm({ ...quoteForm, name: e.target.value })}
                    placeholder="Full Name *"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-zinc-300 text-sm focus:outline-none focus:border-brand-red"
                  />
                  <input
                    type="text"
                    value={quoteForm.company}
                    onChange={(e) => setQuoteForm({ ...quoteForm, company: e.target.value })}
                    placeholder="Company Name"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-zinc-300 text-sm focus:outline-none focus:border-brand-red"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="email"
                    value={quoteForm.email}
                    onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })}
                    placeholder="Email Address *"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-zinc-300 text-sm focus:outline-none focus:border-brand-red"
                  />
                  <input
                    required
                    type="tel"
                    value={quoteForm.phone}
                    onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                    placeholder="Phone / WhatsApp (+971...) *"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-zinc-300 text-sm focus:outline-none focus:border-brand-red"
                  />
                </div>

                <input
                  type="text"
                  value={quoteForm.productName}
                  onChange={(e) => setQuoteForm({ ...quoteForm, productName: e.target.value })}
                  placeholder="Product / Category of Interest (e.g. Split-Case Fire Pump, Clean Agent)"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-zinc-300 text-sm focus:outline-none focus:border-brand-red"
                />

                <textarea
                  rows={3}
                  value={quoteForm.message}
                  onChange={(e) => setQuoteForm({ ...quoteForm, message: e.target.value })}
                  placeholder="Project details, required quantities, or delivery location..."
                  className="w-full px-4 py-3 rounded-xl bg-white border border-zinc-300 text-sm focus:outline-none focus:border-brand-red"
                />

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-xl bg-brand-red text-white font-bold text-sm hover:bg-brand-red-dark transition shadow-red-glow flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending Inquiry...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Request Official Quotation
                    </>
                  )}
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onRequestQuote={(p) => openQuoteModal(p.name, p.sku)}
      />
    </div>
  );
}
