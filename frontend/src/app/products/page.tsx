import React from 'react';
import type { Metadata } from 'next';
import { fetchCategories, fetchProducts } from '@/lib/api';
import CatalogClient from '@/components/products/CatalogClient';
import { COMPANY } from '@/lib/constants';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Products Catalog | Fire Pumps, Extinguishers, Suppression & Safety',
  description: `Explore all 9 certified fire protection and life-safety equipment divisions supplied by ${COMPANY.name} in Dubai, UAE.`,
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string }>;
}) {
  const params = await searchParams;
  const [categories, products] = await Promise.all([fetchCategories(), fetchProducts()]);

  return (
    <CatalogClient
      categories={categories}
      products={products}
      initialCategory={params.category || 'all'}
      initialSearch={params.search || ''}
    />
  );
}
