import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, MapPin, MessageSquare, Phone, ShieldCheck } from 'lucide-react';
import { COMPANY, getWhatsAppProductUrl } from '@/lib/constants';

const FOOTER_CATEGORIES = [
  { slug: 'fire-extinguishers-agents', label: 'Fire Extinguishers & Agents' },
  { slug: 'fire-pumps-controllers', label: 'Fire Pumps & Controllers' },
  { slug: 'fire-suppression-gas-systems', label: 'Fire Suppression & Gas Systems' },
  { slug: 'foam-equipment-concentrates', label: 'Foam Equipment & Concentrates' },
  { slug: 'hydrants-hoses-valves-cabinets', label: 'Hydrants, Hoses, Valves & Cabinets' },
  { slug: 'fire-detection-alarm-lighting', label: 'Fire Detection, Alarm & Lighting' },
  { slug: 'fire-doors-curtains-smoke', label: 'Fire Doors, Curtains & Smoke Control' },
  { slug: 'vehicles-flood-rescue-gear', label: 'Vehicles, Flood Control & Rescue Gear' },
  { slug: 'security-elv-safety-signage', label: 'Security, ELV & Safety Signage' },
];

export default function Footer() {
  return (
    <footer className="bg-brand-black text-zinc-300 border-t-4 border-brand-red">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="relative h-10 w-44">
              <Image
                src="/logo-white.png"
                alt={COMPANY.name}
                fill
                className="object-contain object-left"
              />
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed">
              {COMPANY.name} is a premier supplier of UL, FM, LPCB, and NFPA certified fire
              protection, life safety, and industrial firefighting equipment headquartered in
              Meydan, Dubai, UAE.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {['UL Listed', 'FM Approved', 'LPCB', 'NFPA', 'UAE Civil Defense'].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-semibold text-zinc-200"
                >
                  <ShieldCheck className="w-3 h-3 text-brand-red" />
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Product Categories 1-5 */}
          <div>
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-white mb-4">
              Equipment Divisions
            </h4>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_CATEGORIES.slice(0, 5).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/products?category=${cat.slug}`}
                    className="text-zinc-400 hover:text-brand-red transition-colors"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories 6-9 + Company */}
          <div>
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-white mb-4">
              Systems & Solutions
            </h4>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_CATEGORIES.slice(5).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/products?category=${cat.slug}`}
                    className="text-zinc-400 hover:text-brand-red transition-colors"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2 border-t border-white/10">
                <Link href="/about" className="text-zinc-300 hover:text-brand-red font-semibold">
                  About RANSONZ GLOBAL
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-zinc-300 hover:text-brand-red font-semibold">
                  Contact & Bulk Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Dubai HQ Contact */}
          <div>
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-white mb-4">
              Dubai Headquarters
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-red shrink-0 mt-1" />
                <span className="text-zinc-400">{COMPANY.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${COMPANY.phoneRaw}`}
                  className="flex items-center gap-2.5 text-zinc-300 hover:text-white transition"
                >
                  <Phone className="w-4 h-4 text-brand-red shrink-0" />
                  {COMPANY.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-2.5 text-zinc-300 hover:text-white transition"
                >
                  <Mail className="w-4 h-4 text-brand-red shrink-0" />
                  {COMPANY.email}
                </a>
              </li>
              <li className="pt-2">
                <a
                  href={getWhatsAppProductUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] text-white font-bold text-xs hover:opacity-95 transition"
                >
                  <MessageSquare className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-black/60 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <p>Fire Protection • Suppression • Fire Pumps • Vehicles • ELV & Life Safety</p>
        </div>
      </div>
    </footer>
  );
}
