import type { Metadata } from 'next';
import './globals.css';
import AppShell from '@/components/layout/AppShell';
import { COMPANY } from '@/lib/constants';

export const metadata: Metadata = {
  title: {
    default: `${COMPANY.name} | Fire Protection & Safety Equipment Supplier Dubai, UAE`,
    template: `%s | ${COMPANY.name}`,
  },
  description:
    'Premier B2B supplier of UL, FM, LPCB & NFPA certified fire extinguishers, fire pumps, suppression systems, foam concentrates, hydrants, fire doors, fire trucks & ELV safety solutions in Dubai, UAE.',
  keywords: [
    'RANSONZ GLOBAL',
    'fire protection equipment Dubai',
    'firefighting supplier UAE',
    'UL FM fire pumps Dubai',
    'fire extinguishers UAE Civil Defense',
    'clean agent fire suppression Dubai',
    'foam concentrates AFFF F3',
    'fire rated doors Dubai',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    siteName: COMPANY.name,
    title: `${COMPANY.name} | Fire Protection & Safety Equipment Dubai, UAE`,
    description:
      'Complete B2B catalog of UL/FM/LPCB certified firefighting, suppression, pump, vehicle, and ELV safety systems from Meydan, Dubai.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY.name,
    email: COMPANY.email,
    telephone: COMPANY.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Meydan Grandstand, 6th Floor, Meydan Road, Nad Al Sheba',
      addressLocality: 'Dubai',
      addressCountry: 'AE',
    },
  };

  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
