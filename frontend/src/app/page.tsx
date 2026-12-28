import React from 'react';
import { fetchCategories, fetchProducts } from '@/lib/api';
import HomeClient from '@/components/home/HomeClient';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [categories, featuredProducts] = await Promise.all([
    fetchCategories(),
    fetchProducts({ featured: true }),
  ]);

  return <HomeClient categories={categories} featuredProducts={featuredProducts} />;
}
