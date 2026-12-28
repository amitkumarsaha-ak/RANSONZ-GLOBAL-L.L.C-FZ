import React from 'react';
import type { Metadata } from 'next';
import ContactClient from '@/components/contact/ContactClient';
import { COMPANY } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Contact & Bulk Quote | Meydan, Dubai, UAE',
  description: `Contact ${COMPANY.name} at Meydan Grandstand, Dubai (+971 50 364 8415, ${COMPANY.email}) for bulk fire protection & safety equipment quotes.`,
};

export default function ContactPage() {
  return <ContactClient />;
}
