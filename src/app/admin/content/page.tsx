'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FileText,
  Save,
  CheckCircle2,
  ExternalLink,
  Phone,
  Mail,
  MapPin,
  Instagram,
  Sparkles,
} from 'lucide-react';
import { useData } from '@/context/DataContext';

export default function AdminContentPage() {
  const { settings, updateSettings } = useData();

  const [form, setForm] = useState({
    heroHeading: settings?.heroHeading || 'Transform Your Space. Elevate Your Lifestyle.',
    heroSubtitle: settings?.heroSubtitle || 'From Concept to Comfort.',
    aboutHeadline: settings?.aboutHeadline || 'Crafting Timeless Living Environments With Masterful Precision',
    aboutText: settings?.aboutText || '',
    aboutPhilosophy: settings?.aboutPhilosophy || '',
    contactPhone1: settings?.contactPhone1 || '+91-8849110111',
    contactPhone2: settings?.contactPhone2 || '+91-9427719745',
    contactEmail: settings?.contactEmail || 'revafurnishers23@gmail.com',
    contactAddress: settings?.contactAddress || 'Plot No. 108, 1st Floor, Sector 5, Gandhidham, Kutch, Gujarat - 370201',
    whatsappNumber: settings?.whatsappNumber || '+918849110111',
    instagramHandle: settings?.instagramHandle || 'revaainteriors',
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 4000);
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-4xl">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-serif font-bold text-[#2E6F5E]">
            Website Content Editor
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Edit homepage hero copy, founder statements, and business coordinates live.
          </p>
        </div>

        <Link
          href="/"
          target="_blank"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E6F5E] border border-[#2E6F5E] hover:bg-[#2E6F5E] hover:text-[#E9D49B] px-4 py-2 rounded-lg transition-colors"
        >
          <span>Preview Live Website</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      </div>

      {savedSuccess && (
        <div className="p-4 bg-green-50 border border-green-200 text-green-800 rounded-xl text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-green-600" />
          <span>Website content updated successfully! Public homepage has been refreshed.</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Homepage Hero Section */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-xs font-serif uppercase tracking-widest text-[#2E6F5E] font-semibold">
            <Sparkles className="w-4 h-4" />
            <span>Homepage Hero Section</span>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
              Hero Main Heading
            </label>
            <input
              type="text"
              required
              value={form.heroHeading}
              onChange={(e) => setForm({ ...form, heroHeading: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#2E6F5E]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
              Hero Subtitle / Tagline
            </label>
            <input
              type="text"
              required
              value={form.heroSubtitle}
              onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#2E6F5E]"
            />
          </div>
        </div>

        {/* About Section */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-xs font-serif uppercase tracking-widest text-[#2E6F5E] font-semibold">
            <FileText className="w-4 h-4" />
            <span>About Us & Brand Narrative</span>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
              About Section Headline
            </label>
            <input
              type="text"
              required
              value={form.aboutHeadline}
              onChange={(e) => setForm({ ...form, aboutHeadline: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#2E6F5E]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
              Brand Introduction (Kishor Suthar)
            </label>
            <textarea
              rows={4}
              required
              value={form.aboutText}
              onChange={(e) => setForm({ ...form, aboutText: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#2E6F5E]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
              Craftsmanship Philosophy
            </label>
            <textarea
              rows={3}
              value={form.aboutPhilosophy}
              onChange={(e) => setForm({ ...form, aboutPhilosophy: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#2E6F5E]"
            />
          </div>
        </div>

        {/* Business Coordinates & Visiting Card Details */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-xs font-serif uppercase tracking-widest text-[#2E6F5E] font-semibold">
            <MapPin className="w-4 h-4" />
            <span>Visiting Card Coordinates</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                Primary Phone Number
              </label>
              <input
                type="text"
                required
                value={form.contactPhone1}
                onChange={(e) => setForm({ ...form, contactPhone1: e.target.value })}
                className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#2E6F5E]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                Secondary Phone Number
              </label>
              <input
                type="text"
                value={form.contactPhone2}
                onChange={(e) => setForm({ ...form, contactPhone2: e.target.value })}
                className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#2E6F5E]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                Configurable WhatsApp Destination Number
              </label>
              <input
                type="text"
                required
                value={form.whatsappNumber}
                onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                placeholder="+918849110111"
                className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#2E6F5E]"
              />
              <p className="text-[10px] text-gray-400 mt-1">
                All WhatsApp enquiry buttons across the website route to this number.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                Official Email
              </label>
              <input
                type="email"
                required
                value={form.contactEmail}
                onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#2E6F5E]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                Studio Address
              </label>
              <input
                type="text"
                required
                value={form.contactAddress}
                onChange={(e) => setForm({ ...form, contactAddress: e.target.value })}
                className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#2E6F5E]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                Instagram Handle
              </label>
              <input
                type="text"
                value={form.instagramHandle}
                onChange={(e) => setForm({ ...form, instagramHandle: e.target.value })}
                placeholder="revaainteriors"
                className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#2E6F5E]"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full sm:w-auto px-8 py-3.5 bg-[#2E6F5E] hover:bg-[#235749] text-[#E9D49B] font-semibold uppercase tracking-widest text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <Save className="w-4 h-4" />
          <span>Publish Website Updates</span>
        </button>
      </form>
    </div>
  );
}
