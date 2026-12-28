import React from 'react';
import type { Metadata } from 'next';
import AboutClient from '@/components/about/AboutClient';
import { COMPANY } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'About Us | Dubai Fire Protection & Safety Supplier',
  description: `Learn about ${COMPANY.name} headquartered at Meydan Grandstand, Dubai, UAE — supplying UL, FM, LPCB, and NFPA certified firefighting and safety systems.`,
};

export default function AboutPage() {
  return <AboutClient />;
}
