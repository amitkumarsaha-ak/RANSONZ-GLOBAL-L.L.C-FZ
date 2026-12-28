'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BellRing,
  Camera,
  ChevronDown,
  DoorClosed,
  Droplets,
  Facebook,
  Flame,
  Gauge,
  Linkedin,
  Mail,
  Menu,
  MessageSquare,
  Phone,
  Search,
  ShieldAlert,
  Truck,
  Wrench,
  X,
} from 'lucide-react';
import { COMPANY, getWhatsAppProductUrl } from '@/lib/constants';
import { fetchProducts } from '@/lib/api';
import { Product } from '@/types/catalog';

interface NavbarProps {
  onOpenQuote: () => void;
}

const PRODUCT_DIVISIONS = [
  {
    slug: 'fire-extinguishers-agents',
    label: 'Fire Extinguishers & Agents',
    tag: 'EN3 / UL Portable & Wheeled',
    icon: Flame,
  },
  {
    slug: 'fire-pumps-controllers',
    label: 'Fire Pumps & Controllers',
    tag: 'UL / FM / NFPA 20 Skids',
    icon: Gauge,
  },
  {
    slug: 'fire-suppression-gas-systems',
    label: 'Fire Suppression & Gas Systems',
    tag: 'FK-5-1-12, CO2 & Kitchen UL 300',
    icon: ShieldAlert,
  },
  {
    slug: 'foam-equipment-concentrates',
    label: 'Foam Equipment & Concentrates',
    tag: 'AR-AFFF, F3 & Bladder Tanks',
    icon: Droplets,
  },
  {
    slug: 'hydrants-hoses-valves-cabinets',
    label: 'Hydrants, Hoses, Valves & Cabinets',
    tag: 'Landing Valves & Hose Reels',
    icon: Wrench,
  },
  {
    slug: 'fire-detection-alarm-lighting',
    label: 'Fire Detection, Alarm & Lighting',
    tag: 'Addressable FACP & Emergency',
    icon: BellRing,
  },
  {
    slug: 'fire-doors-curtains-smoke',
    label: 'Fire Doors, Curtains & Smoke Control',
    tag: 'UL 10C Doors & Smoke Vents',
    icon: DoorClosed,
  },
  {
    slug: 'vehicles-flood-rescue-gear',
    label: 'Vehicles, Flood Control & Rescue Gear',
    tag: 'Fire Trucks & EN 469 Gear',
    icon: Truck,
  },
  {
    slug: 'security-elv-safety-signage',
    label: 'Security, ELV & Safety Signage',
    tag: 'CCTV, Access & Photoluminescent',
    icon: Camera,
  },
];

export default function Navbar({ onOpenQuote }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === '/';

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'products' | 'company' | null>(null);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [hoveredProduct, setHoveredProduct] = useState<Product | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchProducts({ limit: 200 }).then((items) => setAllProducts(items));
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const q = searchQuery.trim();
    if (q.length < 2) {
      setSuggestions([]);
      return;
    }
    const timer = setTimeout(async () => {
      const items = await fetchProducts({ search: q, limit: 6 });
      setSuggestions(items);
    }, 180);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchOpen(false);
    router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
  };

  const isTransparent = isHome && !scrolled;
  const previewProduct = hoveredProduct || allProducts[0] || null;

  const navLinkBase =
    'group relative inline-flex items-center gap-1.5 py-2.5 text-[13px] uppercase tracking-[0.08em] font-semibold transition-colors duration-300';

  const underlineClass = (active: boolean) =>
    `pointer-events-none absolute bottom-0 left-0 h-[2px] w-full bg-brand-red origin-left transition-transform duration-300 ease-out ${
      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
    }`;

  return (
    <header
      className={`${
        isHome ? 'fixed' : 'sticky'
      } top-0 left-0 right-0 z-40 w-full transition-all duration-300 ${
        isTransparent
          ? 'bg-gradient-to-b from-black/45 via-black/15 to-transparent'
          : 'bg-white/95 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.08)] border-b border-zinc-200/80'
      }`}
    >
      {/* Top Utility Bar (collapses smoothly on scroll so main navbar moves to top) */}
      <div
        className={`bg-black text-zinc-300 text-xs hidden md:block overflow-hidden transition-all duration-300 ease-out ${
          scrolled
            ? 'max-h-0 opacity-0 border-b-0 pointer-events-none'
            : 'max-h-10 opacity-100 border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <a
              href={`tel:${COMPANY.phoneRaw}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors duration-200"
            >
              <Phone className="w-3 h-3 text-brand-red" />
              <span className="font-medium tracking-wide">{COMPANY.phone}</span>
            </a>
            <span className="text-zinc-700">|</span>
            <a
              href={`mailto:${COMPANY.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors duration-200"
            >
              <Mail className="w-3 h-3 text-brand-red" />
              <span>{COMPANY.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={COMPANY.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="w-7 h-7 rounded-full inline-flex items-center justify-center text-zinc-300 hover:text-white hover:bg-brand-red transition-all duration-200"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
            <a
              href={COMPANY.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              title="Facebook"
              className="w-7 h-7 rounded-full inline-flex items-center justify-center text-zinc-300 hover:text-white hover:bg-brand-red transition-all duration-200"
            >
              <Facebook className="w-3.5 h-3.5" />
            </a>
            <a
              href={getWhatsAppProductUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title={`WhatsApp (${COMPANY.phone})`}
              className="w-7 h-7 rounded-full inline-flex items-center justify-center text-zinc-300 hover:text-white hover:bg-[#25D366] transition-all duration-200"
            >
              <MessageSquare className="w-3.5 h-3.5" />
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              aria-label="Email"
              title={`Email (${COMPANY.email})`}
              className="w-7 h-7 rounded-full inline-flex items-center justify-center text-zinc-300 hover:text-white hover:bg-brand-red transition-all duration-200"
            >
              <Mail className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav Bar (Bristol at_middle style) */}
      <div className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <div className="relative h-10 w-40 sm:w-44 transition-all duration-300">
              <Image
                src={isTransparent ? '/logo-white.png' : '/logo.png'}
                alt="RANSONZ GLOBAL L.L.C-FZ"
                fill
                priority
                className="object-contain object-left"
              />
            </div>
          </Link>

          {/* Desktop Navigation with Bristol Hover & Mega-Menu */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link
              href="/"
              className={`${navLinkBase} ${
                pathname === '/'
                  ? 'text-brand-red'
                  : isTransparent
                    ? 'text-white hover:text-brand-red'
                    : 'text-brand-black hover:text-brand-red'
              }`}
            >
              <span>Home</span>
              <span className={underlineClass(pathname === '/')} />
            </Link>

            {/* Products Full-Width Mega-Menu Trigger */}
            <div
              onMouseEnter={() => setOpenDropdown('products')}
              onMouseLeave={() => {
                setOpenDropdown(null);
                setHoveredProduct(null);
              }}
            >
              <Link
                href="/products"
                className={`${navLinkBase} ${
                  pathname.startsWith('/products') || openDropdown === 'products'
                    ? 'text-brand-red'
                    : isTransparent
                      ? 'text-white hover:text-brand-red'
                      : 'text-brand-black hover:text-brand-red'
                }`}
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    openDropdown === 'products' ? 'rotate-180 text-brand-red' : ''
                  }`}
                />
                <span
                  className={underlineClass(
                    pathname.startsWith('/products') || openDropdown === 'products'
                  )}
                />
              </Link>

              {/* Full-Width White Fade-Up Mega-Menu with Category-Wise All Products + Right Image Preview */}
              <AnimatePresence>
                {openDropdown === 'products' && (
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 right-0 top-full z-50"
                  >
                    <div className="bg-white border-t border-zinc-200 border-b border-zinc-200 shadow-2xl text-brand-black max-h-[78vh] overflow-y-auto">
                      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                          {/* Left: Category-wise Product List */}
                          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-5">
                            {PRODUCT_DIVISIONS.map((div) => {
                              const Icon = div.icon;
                              const catProducts = allProducts.filter(
                                (p) => p.categorySlug === div.slug
                              );
                              return (
                                <div key={div.slug} className="space-y-2">
                                  <Link
                                    href={`/products?category=${div.slug}`}
                                    onClick={() => setOpenDropdown(null)}
                                    className="flex items-center gap-2 pb-2 border-b border-zinc-200 text-xs font-extrabold uppercase tracking-wide text-brand-black hover:text-brand-red transition-colors"
                                  >
                                    <Icon className="w-4 h-4 text-brand-red shrink-0" />
                                    <span className="truncate">{div.label}</span>
                                  </Link>
                                  <ul className="space-y-1">
                                    {catProducts.map((product) => {
                                      const isPreviewed = previewProduct?.id === product.id;
                                      return (
                                        <li key={product.id}>
                                          <Link
                                            href={`/products/${product.slug}`}
                                            onMouseEnter={() => setHoveredProduct(product)}
                                            onClick={() => setOpenDropdown(null)}
                                            className={`block py-0.5 text-xs font-medium transition-all duration-150 ${
                                              isPreviewed
                                                ? 'text-brand-red translate-x-1 font-semibold'
                                                : 'text-zinc-700 hover:text-brand-red hover:translate-x-1'
                                            }`}
                                          >
                                            {product.name}
                                          </Link>
                                        </li>
                                      );
                                    })}
                                  </ul>
                                </div>
                              );
                            })}
                          </div>

                          {/* Right: Hovered Product Image Preview */}
                          <div className="lg:col-span-3 sticky top-6">
                            {previewProduct && (
                              <Link
                                href={`/products/${previewProduct.slug}`}
                                onClick={() => setOpenDropdown(null)}
                                className="group/preview block rounded-xl border border-zinc-200 bg-zinc-50 overflow-hidden shadow-sm hover:border-brand-red/50 transition-all"
                              >
                                <div className="relative aspect-[4/3] w-full bg-zinc-100 overflow-hidden">
                                  <Image
                                    src={previewProduct.image}
                                    alt={previewProduct.name}
                                    fill
                                    className="object-cover transition-transform duration-300 group-hover/preview:scale-105"
                                    sizes="300px"
                                  />
                                </div>
                                <div className="p-3.5 bg-white border-t border-zinc-100">
                                  <p className="text-[10px] font-bold uppercase tracking-wider text-brand-red truncate">
                                    {previewProduct.categoryName}
                                  </p>
                                  <p className="text-sm font-bold text-brand-black mt-0.5 line-clamp-2 group-hover/preview:text-brand-red transition-colors">
                                    {previewProduct.name}
                                  </p>
                                  <p className="text-[11px] font-mono text-zinc-500 mt-1">
                                    {previewProduct.sku}
                                  </p>
                                </div>
                              </Link>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Sectors Link */}
            <Link
              href="/#sectors"
              className={`${navLinkBase} ${
                isTransparent
                  ? 'text-white hover:text-brand-red'
                  : 'text-brand-black hover:text-brand-red'
              }`}
            >
              <span>Sectors</span>
              <span className={underlineClass(false)} />
            </Link>

            {/* Company / About Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('company')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href="/about"
                className={`${navLinkBase} ${
                  pathname.startsWith('/about') || openDropdown === 'company'
                    ? 'text-brand-red'
                    : isTransparent
                      ? 'text-white hover:text-brand-red'
                      : 'text-brand-black hover:text-brand-red'
                }`}
              >
                <span>About Us</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    openDropdown === 'company' ? 'rotate-180 text-brand-red' : ''
                  }`}
                />
                <span
                  className={underlineClass(
                    pathname.startsWith('/about') || openDropdown === 'company'
                  )}
                />
              </Link>

              <AnimatePresence>
                {openDropdown === 'company' && (
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 top-full pt-3 w-64 z-50"
                  >
                    <div className="bg-white border border-zinc-200 shadow-2xl p-2 space-y-1 text-brand-black rounded-lg">
                      <Link
                        href="/about"
                        onClick={() => setOpenDropdown(null)}
                        className="block px-3.5 py-2.5 rounded-md text-xs font-semibold text-zinc-800 hover:bg-zinc-100 hover:text-brand-red transition-colors"
                      >
                        Company Profile (Dubai HQ)
                      </Link>
                      <Link
                        href="/#sectors"
                        onClick={() => setOpenDropdown(null)}
                        className="block px-3.5 py-2.5 rounded-md text-xs font-semibold text-zinc-800 hover:bg-zinc-100 hover:text-brand-red transition-colors"
                      >
                        Industries &amp; Sectors Served
                      </Link>
                      <Link
                        href="/#certifications"
                        onClick={() => setOpenDropdown(null)}
                        className="block px-3.5 py-2.5 rounded-md text-xs font-semibold text-zinc-800 hover:bg-zinc-100 hover:text-brand-red transition-colors"
                      >
                        UL / FM / LPCB Certifications
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/contact"
              className={`${navLinkBase} ${
                pathname.startsWith('/contact')
                  ? 'text-brand-red'
                  : isTransparent
                    ? 'text-white hover:text-brand-red'
                    : 'text-brand-black hover:text-brand-red'
              }`}
            >
              <span>Contact</span>
              <span className={underlineClass(pathname.startsWith('/contact'))} />
            </Link>
          </nav>

          {/* Right Actions: Sleek Search Toggle + Quote CTA + Mobile Menu */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search equipment"
              className={`hidden md:inline-flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-200 ${
                isTransparent
                  ? 'border-white/25 text-white hover:bg-white/15 hover:border-white/50'
                  : 'border-zinc-200 text-brand-black hover:border-brand-red hover:text-brand-red'
              }`}
            >
              {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
            </button>

            <button
              onClick={onOpenQuote}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-brand-red text-white text-xs uppercase tracking-wider font-semibold hover:bg-brand-red-dark transition-all duration-200 shadow-red-glow"
            >
              Request Quote
            </button>

            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className={`lg:hidden p-2.5 border transition ${
                isTransparent
                  ? 'border-white/30 text-white hover:border-brand-red'
                  : 'border-zinc-200 text-brand-black hover:border-brand-red'
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Expandable Live Search Bar Overlay */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              ref={searchRef}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="hidden md:block absolute left-0 right-0 top-full bg-white border-b border-zinc-200 shadow-xl z-50"
            >
              <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <form onSubmit={handleSearchSubmit} className="relative flex items-center gap-3">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search pumps, extinguishers, clean agent, UL/FM..."
                      className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 border border-zinc-200 text-sm text-brand-black placeholder:text-zinc-500 focus:outline-none focus:bg-white focus:border-brand-red"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-brand-red text-white text-xs uppercase tracking-wider font-semibold hover:bg-brand-red-dark transition"
                  >
                    Search
                  </button>
                </form>

                {suggestions.length > 0 && (
                  <div className="mt-3 border border-zinc-200 divide-y divide-zinc-100 max-h-72 overflow-y-auto">
                    {suggestions.map((item) => (
                      <Link
                        key={item.id}
                        href={`/products/${item.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center gap-3 px-3.5 py-2.5 hover:bg-zinc-50 transition"
                      >
                        <div className="relative w-10 h-10 overflow-hidden shrink-0 bg-zinc-100">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="40px"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-brand-black truncate">{item.name}</p>
                          <p className="text-[11px] text-zinc-500 truncate">
                            {item.categoryName} • {item.sku}
                          </p>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-brand-red shrink-0" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-brand-black/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-white shadow-2xl z-50 flex flex-col justify-between p-6 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-zinc-200">
                  <div className="relative h-9 w-36">
                    <Image
                      src="/logo.png"
                      alt="RANSONZ GLOBAL"
                      fill
                      className="object-contain object-left"
                    />
                  </div>
                  <button
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="p-2 text-zinc-500 hover:text-brand-black hover:bg-zinc-100"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile Search */}
                <form onSubmit={handleSearchSubmit} className="mt-5 relative">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search equipment..."
                    className="w-full pl-10 pr-4 py-2.5 bg-brand-surface border border-zinc-200 text-sm text-brand-black focus:outline-none focus:border-brand-red"
                  />
                </form>

                <nav className="mt-6 flex flex-col gap-1.5">
                  {[
                    { href: '/', label: 'Home' },
                    { href: '/products', label: 'Products Catalog' },
                    { href: '/about', label: 'About Us' },
                    { href: '/contact', label: 'Contact & Bulk Quote' },
                  ].map((link) => {
                    const active =
                      link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={`px-4 py-3 text-sm font-semibold transition ${
                          active
                            ? 'bg-brand-red text-white'
                            : 'text-brand-black hover:bg-zinc-100'
                        }`}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-6 border-t border-zinc-200 space-y-3">
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenQuote();
                  }}
                  className="w-full py-3 bg-brand-red text-white font-semibold text-sm uppercase tracking-wider"
                >
                  Request Bulk Quote
                </button>
                <a
                  href={getWhatsAppProductUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-[#25D366] text-white font-semibold text-sm flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  WhatsApp {COMPANY.phone}
                </a>
                <p className="text-[11px] text-zinc-500 text-center">{COMPANY.shortAddress}</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
