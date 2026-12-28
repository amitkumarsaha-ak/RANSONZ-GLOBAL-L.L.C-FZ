'use client';

import React, { useMemo, useState } from 'react';
import { LayoutGrid, List, Search, SlidersHorizontal, X } from 'lucide-react';
import { Category, Product } from '@/types/catalog';
import { Reveal, StaggerGrid, StaggerItem } from '@/components/motion/MotionPrimitives';
import ProductCard from './ProductCard';
import QuickViewModal from './QuickViewModal';
import { useQuoteModal } from '@/components/layout/AppShell';

interface CatalogClientProps {
  categories: Category[];
  products: Product[];
  initialCategory?: string;
  initialSearch?: string;
}

export default function CatalogClient({
  categories,
  products,
  initialCategory = 'all',
  initialSearch = '',
}: CatalogClientProps) {
  const { openQuoteModal } = useQuoteModal();
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'all');
  const [searchTerm, setSearchTerm] = useState(initialSearch || '');
  const [certFilter, setCertFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCat =
        selectedCategory === 'all' || p.categorySlug === selectedCategory;

      const matchesCert =
        certFilter === 'all' ||
        p.certifications.some((c) => c.toLowerCase().includes(certFilter.toLowerCase()));

      const q = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.highlights.some((h) => h.toLowerCase().includes(q));

      return matchesCat && matchesCert && matchesSearch;
    });
  }, [products, selectedCategory, certFilter, searchTerm]);

  const activeCategoryObj = categories.find((c) => c.slug === selectedCategory);

  return (
    <div className="bg-brand-surface min-h-screen">
      {/* Page Header */}
      <div className="bg-brand-black text-white border-b-4 border-brand-red py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal direction="left">
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand-red">
              RANSONZ GLOBAL L.L.C-FZ • Product Catalog
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold mt-2">
              {activeCategoryObj ? activeCategoryObj.name : 'Complete Fire & Safety Equipment Catalog'}
            </h1>
            <p className="text-sm sm:text-base text-zinc-300 mt-3 max-w-2xl">
              {activeCategoryObj
                ? activeCategoryObj.description
                : 'Browse all 9 certified equipment divisions. Filter by category, compliance standard, or keyword and request instant B2B quotes.'}
            </p>
          </Reveal>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Top Search & Controls Bar */}
        <div className="bg-white p-4 rounded-2xl border border-zinc-200 shadow-sm mb-8 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter by product name, SKU, agent (e.g. FK-5-1-12, Split-Case, AFFF)..."
              className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-brand-surface border border-zinc-200 text-sm focus:outline-none focus:bg-white focus:border-brand-red"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-brand-red"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-zinc-500" />
              <select
                value={certFilter}
                onChange={(e) => setCertFilter(e.target.value)}
                className="px-3 py-2.5 rounded-xl bg-brand-surface border border-zinc-200 text-xs font-bold text-brand-black focus:outline-none focus:border-brand-red"
              >
                <option value="all">All Certifications</option>
                <option value="UL">UL Listed</option>
                <option value="FM">FM Approved</option>
                <option value="LPCB">LPCB Certified</option>
                <option value="NFPA">NFPA Compliant</option>
                <option value="UAE Civil Defense">UAE Civil Defense</option>
                <option value="EN">EN Certified</option>
              </select>
            </div>

            <div className="flex items-center rounded-xl border border-zinc-200 p-1 bg-brand-surface">
              <button
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`p-2 rounded-lg transition ${
                  viewMode === 'grid'
                    ? 'bg-brand-red text-white shadow-sm'
                    : 'text-zinc-600 hover:text-brand-black'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                aria-label="List view"
                className={`p-2 rounded-lg transition ${
                  viewMode === 'list'
                    ? 'bg-brand-red text-white shadow-sm'
                    : 'text-zinc-600 hover:text-brand-black'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar Category Tabs (9 Categories) */}
          <aside className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-zinc-200 p-4 sticky top-28">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-zinc-500 px-2 mb-3">
                9 Equipment Divisions
              </h2>
              <div className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`shrink-0 text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-between gap-2 ${
                    selectedCategory === 'all'
                      ? 'bg-brand-red text-white shadow-sm'
                      : 'text-brand-black hover:bg-zinc-100'
                  }`}
                >
                  <span>All Divisions</span>
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] ${
                      selectedCategory === 'all' ? 'bg-white/20 text-white' : 'bg-zinc-200'
                    }`}
                  >
                    {products.length}
                  </span>
                </button>

                {categories.map((cat) => {
                  const active = selectedCategory === cat.slug;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.slug)}
                      className={`shrink-0 text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-between gap-2 ${
                        active
                          ? 'bg-brand-red text-white shadow-sm'
                          : 'text-zinc-700 hover:bg-zinc-100 hover:text-brand-black'
                      }`}
                    >
                      <span className="line-clamp-2">{cat.name}</span>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] shrink-0 ${
                          active ? 'bg-white/20 text-white' : 'bg-zinc-100 text-zinc-600'
                        }`}
                      >
                        {cat.productCount}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Product Grid / List */}
          <div className="lg:col-span-9">
            <div className="flex items-center justify-between mb-5">
              <p className="text-sm font-semibold text-zinc-600">
                Showing <span className="text-brand-black font-extrabold">{filteredProducts.length}</span>{' '}
                certified products
              </p>
              {(selectedCategory !== 'all' || searchTerm || certFilter !== 'all') && (
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchTerm('');
                    setCertFilter('all');
                  }}
                  className="text-xs font-bold text-brand-red hover:underline"
                >
                  Reset Filters
                </button>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-zinc-200 p-12 text-center">
                <h3 className="text-lg font-bold text-brand-black">No matching products found</h3>
                <p className="text-sm text-zinc-600 mt-1">
                  Try clearing your search keyword or selecting &ldquo;All Divisions&rdquo;.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchTerm('');
                    setCertFilter('all');
                  }}
                  className="mt-4 px-5 py-2.5 rounded-xl bg-brand-red text-white text-xs font-bold"
                >
                  Show All Products
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <StaggerGrid
                key={`${selectedCategory}-${certFilter}-${searchTerm}`}
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
              >
                {filteredProducts.map((product) => (
                  <StaggerItem key={product.id}>
                    <ProductCard
                      product={product}
                      layout="grid"
                      onQuickView={(p) => setQuickViewProduct(p)}
                      onRequestQuote={(p) => openQuoteModal(p.name, p.sku)}
                    />
                  </StaggerItem>
                ))}
              </StaggerGrid>
            ) : (
              <div className="space-y-5">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    layout="list"
                    onQuickView={(p) => setQuickViewProduct(p)}
                    onRequestQuote={(p) => openQuoteModal(p.name, p.sku)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onRequestQuote={(p) => openQuoteModal(p.name, p.sku)}
      />
    </div>
  );
}
