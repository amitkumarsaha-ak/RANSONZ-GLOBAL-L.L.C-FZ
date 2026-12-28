'use client';

import React, { createContext, useContext, useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingActions from './FloatingActions';
import QuoteModal from '../products/QuoteModal';
import { ScrollProgressBar } from '../motion/MotionPrimitives';

interface QuoteContextType {
  openQuoteModal: (productName?: string, productSku?: string) => void;
}

const QuoteContext = createContext<QuoteContextType>({
  openQuoteModal: () => {},
});

export function useQuoteModal() {
  return useContext(QuoteContext);
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [quoteState, setQuoteState] = useState<{
    isOpen: boolean;
    productName: string;
    productSku: string;
  }>({
    isOpen: false,
    productName: '',
    productSku: '',
  });

  const openQuoteModal = (productName = '', productSku = '') => {
    setQuoteState({ isOpen: true, productName, productSku });
  };

  const closeQuoteModal = () => {
    setQuoteState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <QuoteContext.Provider value={{ openQuoteModal }}>
      <div className="min-h-screen flex flex-col bg-white text-brand-black">
        <ScrollProgressBar />
        <Navbar onOpenQuote={() => openQuoteModal()} />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActions onOpenInquiry={() => openQuoteModal()} />
        <QuoteModal
          isOpen={quoteState.isOpen}
          onClose={closeQuoteModal}
          productName={quoteState.productName}
          productSku={quoteState.productSku}
        />
      </div>
    </QuoteContext.Provider>
  );
}
