'use client';

import React from 'react';
import Link from 'next/link';
import {
  Package,
  FolderKanban,
  Inbox,
  TrendingUp,
  AlertCircle,
  Plus,
  ArrowRight,
  ExternalLink,
  CheckCircle,
  Clock,
  Sparkles,
} from 'lucide-react';
import { useData } from '@/context/DataContext';

export default function AdminOverviewPage() {
  const { products, projects, enquiries, updateEnquiryStatus } = useData();

  const totalProducts = products.length;
  const availableProducts = products.filter((p) => p.isAvailable && p.stockQuantity > 0).length;
  const outOfStockProducts = products.filter((p) => !p.isAvailable || p.stockQuantity <= 0).length;
  const totalProjects = projects.length;
  const totalEnquiries = enquiries.length;
  const pendingEnquiries = enquiries.filter((e) => e.status === 'pending');

  const recentProducts = [...products]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const recentEnquiries = [...enquiries]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-serif uppercase tracking-widest text-[#2E6F5E] font-semibold mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Store Overview & Diagnostics</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2E6F5E]">
            REVA Management Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Real-time local data synchronised across customer website and admin console.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-2 bg-[#2E6F5E] hover:bg-[#235749] text-[#E9D49B] px-4 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all shadow"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Product</span>
          </Link>
          <Link
            href="/admin/projects"
            className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 border border-gray-300 text-gray-800 px-4 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>New Project</span>
          </Link>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Products */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <span className="text-xs uppercase tracking-wider text-gray-500 font-semibold block">
              Total Products
            </span>
            <span className="text-3xl font-serif font-bold text-[#2E6F5E] mt-1 block">
              {totalProducts}
            </span>
            <span className="text-[11px] text-gray-400 mt-1 block">
              {availableProducts} In Stock • {outOfStockProducts} Out of Stock
            </span>
          </div>
          <div className="p-3 bg-[#2E6F5E]/10 rounded-xl text-[#2E6F5E]">
            <Package className="w-6 h-6" />
          </div>
        </div>

        {/* Total Projects */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <span className="text-xs uppercase tracking-wider text-gray-500 font-semibold block">
              Active Projects
            </span>
            <span className="text-3xl font-serif font-bold text-[#2E6F5E] mt-1 block">
              {totalProjects}
            </span>
            <span className="text-[11px] text-gray-400 mt-1 block">
              Portfolio entries published
            </span>
          </div>
          <div className="p-3 bg-[#E9D49B]/30 rounded-xl text-[#2E6F5E]">
            <FolderKanban className="w-6 h-6" />
          </div>
        </div>

        {/* Total Enquiries */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <span className="text-xs uppercase tracking-wider text-gray-500 font-semibold block">
              Total Enquiries
            </span>
            <span className="text-3xl font-serif font-bold text-[#2E6F5E] mt-1 block">
              {totalEnquiries}
            </span>
            <span className="text-[11px] text-red-600 font-semibold mt-1 block">
              {pendingEnquiries.length} Action Pending
            </span>
          </div>
          <div className="p-3 bg-red-100 rounded-xl text-red-600">
            <Inbox className="w-6 h-6" />
          </div>
        </div>

        {/* Phase 1 Local Architecture State */}
        <div className="bg-[#235749] text-[#F5F0E4] p-6 rounded-2xl shadow-sm border border-[#E9D49B]/30 flex items-center justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-[#E9D49B] font-semibold block">
              Architecture Status
            </span>
            <span className="text-lg font-serif font-bold text-white mt-1 block">
              Phase 1 Standalone
            </span>
            <span className="text-[11px] text-[#F5F0E4]/70 mt-1 block">
              IndexedDB & Local State Active
            </span>
          </div>
          <div className="p-3 bg-[#2E6F5E] rounded-xl text-[#E9D49B]">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Two Column Layout: Recent Enquiries & Recent Products */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Recent Customer Enquiries */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-200 space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <div>
              <h2 className="text-lg font-serif font-bold text-[#2E6F5E]">
                Recent Customer Enquiries
              </h2>
              <p className="text-xs text-gray-500">
                Submitted from public website contact form
              </p>
            </div>
            <Link
              href="/admin/enquiries"
              className="text-xs font-semibold text-[#2E6F5E] hover:underline flex items-center gap-1"
            >
              <span>View All ({totalEnquiries})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {recentEnquiries.length === 0 ? (
            <p className="text-sm text-gray-400 py-6 text-center">No enquiries received yet.</p>
          ) : (
            <div className="divide-y divide-gray-100 space-y-4">
              {recentEnquiries.map((enq) => (
                <div key={enq.id} className="pt-4 first:pt-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-gray-900">{enq.name}</span>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                          enq.status === 'pending'
                            ? 'bg-amber-100 text-amber-800'
                            : enq.status === 'contacted'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-green-100 text-green-800'
                        }`}
                      >
                        {enq.status}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">
                      {enq.phone} • {enq.service}
                    </p>
                    <p className="text-xs text-gray-600 line-clamp-1 italic">
                      &ldquo;{enq.message}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {enq.status !== 'completed' ? (
                      <button
                        onClick={() => updateEnquiryStatus(enq.id, 'completed')}
                        className="px-2.5 py-1 bg-green-50 text-green-700 hover:bg-green-100 rounded text-xs font-medium transition-colors"
                      >
                        Mark Done
                      </button>
                    ) : (
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5 text-green-600" /> Done
                      </span>
                    )}

                    <a
                      href={`https://wa.me/${enq.phone.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366] hover:text-white rounded text-xs font-semibold transition-colors"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Recent Products Added */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-200 space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <div>
              <h2 className="text-lg font-serif font-bold text-[#2E6F5E]">
                Catalogue Inventory
              </h2>
              <p className="text-xs text-gray-500">
                Latest products in the showroom
              </p>
            </div>
            <Link
              href="/admin/products"
              className="text-xs font-semibold text-[#2E6F5E] hover:underline flex items-center gap-1"
            >
              <span>Manage ({totalProducts})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {recentProducts.map((prod) => (
              <div
                key={prod.id}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-100"
              >
                <div>
                  <h4 className="font-semibold text-xs text-gray-900 line-clamp-1">
                    {prod.name}
                  </h4>
                  <p className="text-[11px] text-gray-400">
                    {prod.category} • {prod.priceOnRequest ? 'Price on Request' : `₹${prod.price.toLocaleString('en-IN')}`}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider ${
                      prod.isAvailable && prod.stockQuantity > 0
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {prod.isAvailable && prod.stockQuantity > 0 ? `${prod.stockQuantity} in stock` : 'Out of Stock'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <Link
              href="/admin/products"
              className="w-full py-2.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-xs font-semibold text-center block text-gray-700 transition-colors"
            >
              Go to Product Management
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
