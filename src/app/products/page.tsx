'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import {
  Search,
  SlidersHorizontal,
  X,
  Eye,
  Shield,
  Ruler,
  Layers,
  Sparkles,
} from 'lucide-react';
import { useData } from '@/context/DataContext';
import { Product, ProductCategory } from '@/types';
import { WhatsAppButton } from '@/components/common/WhatsAppButton';

const CATEGORIES: ProductCategory[] = [
  'Wardrobe & Sofa',
  'Living Room',
  'Kids Furniture',
  'Dressing Areas',
  'Terrace & Waterproof Sofas',
  'Balcony Makeover',
  'Foyer Area',
  'Office Furniture',
  'Sofas',
  'Beds',
  'Wardrobes',
  'Dining Tables',
  'Chairs',
  'TV Units',
  'Cabinets',
  'Custom Furniture',
  'Other Furniture',
];

function ProductsCatalogueContent() {
  const { products } = useData();
  const searchParams = useSearchParams();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'newest'>('featured');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    const catParam = searchParams.get('cat');
    if (catParam && CATEGORIES.includes(catParam as ProductCategory)) {
      setSelectedCategory(catParam);
    }
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => p.isPublished)
      .filter((p) => {
        if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
        if (inStockOnly && (!p.isAvailable || p.stockQuantity <= 0)) return false;
        if (searchQuery.trim() !== '') {
          const q = searchQuery.toLowerCase();
          const matchName = p.name.toLowerCase().includes(q);
          const matchDesc = p.description.toLowerCase().includes(q);
          const matchCat = p.category.toLowerCase().includes(q);
          const matchMat = p.materials?.toLowerCase().includes(q);
          if (!matchName && !matchDesc && !matchCat && !matchMat) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'featured') {
          if (a.isFeatured && !b.isFeatured) return -1;
          if (!a.isFeatured && b.isFeatured) return 1;
          return 0;
        }
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'newest') {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        }
        return 0;
      });
  }, [products, selectedCategory, searchQuery, sortBy, inStockOnly]);

  return (
    <div className="bg-[#F6FAF7] min-h-screen py-12">
      {/* Editorial Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="bg-gradient-to-r from-[#EAF5EE] to-[#D5ECDF] rounded-2xl p-8 sm:p-10 border border-[#4D947E]/25">
          <div className="inline-flex items-center gap-2 text-xs font-serif uppercase tracking-[0.25em] text-[#2E6F5E] font-bold mb-2">
            <span>Custom Carpentry &amp; Showroom</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif text-[#1B4338] font-medium tracking-tight">
            Furniture &amp; Space Solutions Catalogue
          </h1>
          <p className="mt-3 text-[#2D5E4F] max-w-2xl font-sans text-sm sm:text-base leading-relaxed">
            Built to order for Homes, Villas &amp; Offices. Browse Wardrobes &amp; Sofas, Kids Furniture, Dressing Vanities, Terrace Waterproof Sofas, Balcony Makeovers, Foyer Units, and Office Spaces.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="mt-8 flex flex-col lg:flex-row gap-4 items-center justify-between">
          <div className="relative w-full lg:w-96">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search wardrobes, waterproof sofas, kids, office..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#4D947E]/30 focus:outline-none focus:border-[#2E6F5E] text-sm bg-white shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto justify-between lg:justify-end">
            <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="rounded border-gray-300 text-[#2E6F5E] focus:ring-[#2E6F5E] h-4 w-4"
              />
              <span className="font-medium">Ready / In-Stock Only</span>
            </label>

            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500 hidden sm:inline">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc' | 'newest')}
                className="px-3 py-2 rounded-lg border border-[#4D947E]/30 text-xs bg-white text-gray-700 focus:outline-none focus:border-[#2E6F5E]"
              >
                <option value="featured">Featured First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">Newest Arrivals</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Pills — Horizontal scroll on Phone, wrapped grid on Tablet/PC */}
        <div className="mt-6 flex sm:flex-wrap items-center gap-2 overflow-x-auto sm:overflow-visible pb-2">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all ${
              selectedCategory === 'All'
                ? 'bg-[#2E6F5E] text-[#E9D49B] shadow-md'
                : 'bg-white text-gray-700 hover:bg-[#EAF5EE] border border-[#4D947E]/25'
            }`}
          >
            All Items ({products.filter((p) => p.isPublished).length})
          </button>
          {CATEGORIES.map((category) => {
            const count = products.filter((p) => p.isPublished && p.category === category).length;
            if (count === 0 && selectedCategory !== category) return null;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 rounded-full text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? 'bg-[#2E6F5E] text-[#E9D49B] shadow-md'
                    : 'bg-white text-gray-700 hover:bg-[#EAF5EE] border border-[#4D947E]/25'
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl p-16 text-center border border-[#4D947E]/25 max-w-xl mx-auto space-y-4">
            <SlidersHorizontal className="w-12 h-12 text-[#4D947E]/50 mx-auto" />
            <h3 className="text-xl font-serif text-[#1B4338]">No matching furniture pieces found</h3>
            <p className="text-sm text-gray-500">
              Try adjusting your search criteria or resetting filters to view our full collection. We also custom-build any design on contract!
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setInStockOnly(false);
              }}
              className="px-6 py-2 bg-[#2E6F5E] text-[#E9D49B] rounded-lg text-xs font-semibold uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden border border-[#4D947E]/20 shadow-sm hover:shadow-luxury transition-all duration-300 group flex flex-col justify-between"
              >
                <div
                  className="relative aspect-[4/3] bg-gray-100 cursor-pointer overflow-hidden"
                  onClick={() => {
                    setSelectedProduct(product);
                    setActiveImageIdx(0);
                  }}
                >
                  <Image
                    src={product.images[0] || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80'}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white/95 backdrop-blur-sm text-[#1B4338] text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-md flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick View</span>
                    </span>
                  </div>

                  <div className="absolute top-3 left-3 bg-[#2E6F5E] text-[#E9D49B] text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded shadow">
                    {product.category}
                  </div>

                  {product.isFeatured && (
                    <div className="absolute top-3 right-3 bg-[#E9D49B] text-[#1D4B3E] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow">
                      Popular
                    </div>
                  )}

                  {!product.isAvailable && (
                    <div className="absolute bottom-3 left-3 bg-amber-900/90 text-white text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded">
                      Made to Order
                    </div>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div
                    className="cursor-pointer"
                    onClick={() => {
                      setSelectedProduct(product);
                      setActiveImageIdx(0);
                    }}
                  >
                    <h3 className="font-serif text-base font-bold text-gray-900 group-hover:text-[#2E6F5E] transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-xs text-gray-500 line-clamp-2 mt-1.5 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-gray-400 block uppercase tracking-wider">
                        Estimate
                      </span>
                      <span className="font-serif font-bold text-[#1B4338] text-base">
                        {product.priceOnRequest
                          ? 'Price on Request'
                          : `₹${product.price.toLocaleString('en-IN')}`}
                      </span>
                    </div>

                    <WhatsAppButton
                      productName={product.name}
                      label="Enquire"
                      className="py-1.5 px-3.5 text-xs font-medium"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Product Details Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#D5ECDF] relative flex flex-col md:flex-row">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 p-2 bg-white/95 hover:bg-white rounded-full text-gray-700 shadow-md"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="md:w-1/2 p-4 sm:p-6 bg-[#F6FAF7] flex flex-col justify-between shrink-0">
              <div className="relative aspect-[4/3] sm:aspect-square w-full rounded-xl overflow-hidden bg-gray-200 shadow-inner">
                <Image
                  src={
                    selectedProduct.images[activeImageIdx] ||
                    selectedProduct.images[0] ||
                    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80'
                  }
                  alt={selectedProduct.name}
                  fill
                  className="object-cover"
                />
              </div>

              {selectedProduct.images.length > 1 && (
                <div className="flex gap-2.5 mt-4 overflow-x-auto pb-1">
                  {selectedProduct.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIdx(idx)}
                      className={`relative w-16 h-16 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                        activeImageIdx === idx
                          ? 'border-[#2E6F5E] scale-105 shadow-md'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <Image src={img} alt="Thumbnail" fill className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-block bg-[#2E6F5E] text-[#E9D49B] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded">
                  {selectedProduct.category}
                </div>

                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1B4338]">
                  {selectedProduct.name}
                </h2>

                <div className="text-xl sm:text-2xl font-serif text-gray-900 font-semibold">
                  {selectedProduct.priceOnRequest
                    ? 'Price on Request'
                    : `₹${selectedProduct.price.toLocaleString('en-IN')}`}
                </div>

                <p className="text-sm text-gray-600 leading-relaxed font-sans">
                  {selectedProduct.description}
                </p>

                <div className="pt-4 border-t border-gray-200 space-y-2.5 text-xs text-gray-700">
                  {selectedProduct.dimensions && (
                    <div className="flex items-start gap-2">
                      <Ruler className="w-4 h-4 text-[#2E6F5E] shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-gray-900">Dimensions:</strong> {selectedProduct.dimensions}
                      </span>
                    </div>
                  )}

                  {selectedProduct.materials && (
                    <div className="flex items-start gap-2">
                      <Layers className="w-4 h-4 text-[#2E6F5E] shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-gray-900">Materials:</strong> {selectedProduct.materials}
                      </span>
                    </div>
                  )}

                  {selectedProduct.finish && (
                    <div className="flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-[#2E6F5E] shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-gray-900">Finish:</strong> {selectedProduct.finish}
                      </span>
                    </div>
                  )}

                  {selectedProduct.warranty && (
                    <div className="flex items-start gap-2">
                      <Shield className="w-4 h-4 text-[#2E6F5E] shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-gray-900">Warranty:</strong> {selectedProduct.warranty}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-6 border-t border-gray-200 flex flex-col gap-3">
                <WhatsAppButton
                  productName={selectedProduct.name}
                  label="Get Custom Size & Contract Quote on WhatsApp"
                  className="w-full justify-center py-3.5 text-sm"
                />
                <p className="text-[11px] text-gray-400 text-center">
                  Built on contract in Gandhidham &amp; Kutch • Custom measurements &amp; fabrics available.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F6FAF7] py-12 text-center text-[#2E6F5E]">Loading furniture catalogue...</div>}>
      <ProductsCatalogueContent />
    </Suspense>
  );
}
