'use client';

import React, { useState } from 'react';
import {
  Settings,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  Database,
  Lock,
  Cloud,
  FileCode,
  ShieldAlert,
  Server,
  Sparkles,
} from 'lucide-react';
import { useData } from '@/context/DataContext';

export default function AdminSettingsPage() {
  const { resetAllDataToDemo } = useData();

  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);

  const handleReset = async () => {
    await resetAllDataToDemo();
    setConfirmModalOpen(false);
    setResetSuccess(true);
    setTimeout(() => setResetSuccess(false), 5000);
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-4xl">
      {/* Top Header */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-sm">
        <h1 className="text-2xl font-serif font-bold text-[#2E6F5E]">
          System Settings & Phase 2 Roadmap
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          Manage local demo state, diagnostics, and review Phase 2 backend architecture specifications.
        </p>
      </div>

      {resetSuccess && (
        <div className="p-4 bg-green-50 border border-green-200 text-green-800 rounded-xl text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
          <span>All products, projects, enquiries, and settings have been reset to pristine initial demo state!</span>
        </div>
      )}

      {/* Reset Demo Data Card */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-red-200 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-xs font-serif uppercase tracking-widest text-red-700 font-semibold">
          <AlertTriangle className="w-4 h-4 text-red-600" />
          <span>Reset Application State</span>
        </div>

        <h3 className="text-lg font-serif font-bold text-gray-900">
          Restore Initial Showcase Data
        </h3>
        <p className="text-xs text-gray-600 leading-relaxed max-w-2xl">
          If you added, edited, or deleted products/projects during client presentation rehearsals, you can instantly restore all 12+ luxury furniture products, 6+ interior projects, and initial visiting card settings.
        </p>

        <button
          onClick={() => setConfirmModalOpen(true)}
          className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2 shadow"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset All Data to Demo Defaults</span>
        </button>
      </div>

      {/* Confirmation Modal */}
      {confirmModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl space-y-4 border border-red-300">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <h3 className="text-xl font-serif font-bold text-gray-900 text-center">
              Confirm Data Reset
            </h3>

            <p className="text-xs text-gray-600 text-center leading-relaxed">
              This will reset all locally stored products, projects, enquiries, and IndexedDB uploaded images back to the default REVA Furniture catalog.
            </p>

            <div className="flex gap-3 pt-4">
              <button
                onClick={() => setConfirmModalOpen(false)}
                className="flex-1 py-2.5 rounded-lg border border-gray-300 text-xs font-semibold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleReset}
                className="flex-1 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold uppercase tracking-wider"
              >
                Yes, Reset Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Phase 2 Architecture Documentation Section */}
      <div className="bg-[#235749] text-[#F5F0E4] p-6 sm:p-8 rounded-2xl border border-[#E9D49B]/30 shadow-xl space-y-6">
        <div className="flex items-center gap-2 text-xs font-serif uppercase tracking-widest text-[#E9D49B] font-semibold">
          <Server className="w-4 h-4" />
          <span>Phase 2 Technical Architecture Ready</span>
        </div>

        <h3 className="text-2xl font-serif text-white font-medium">
          Modular Backend Migration Architecture
        </h3>

        <p className="text-xs text-[#F5F0E4]/80 leading-relaxed font-sans">
          This Phase 1 application has been strictly engineered with modular service abstraction layers. When the client approves Phase 1, the temporary client-side data layer can be seamlessly replaced with a production backend (e.g. Supabase, PostgreSQL, or custom Node.js API) without rewriting any frontend components.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="bg-[#2E6F5E] p-4 rounded-xl border border-[#E9D49B]/20 space-y-2">
            <div className="flex items-center gap-2 text-[#E9D49B] text-xs font-semibold uppercase">
              <Database className="w-4 h-4" />
              <span>PostgreSQL Database</span>
            </div>
            <p className="text-[11px] text-[#F5F0E4]/70">
              Target tables: <code className="text-white">products</code>, <code className="text-white">projects</code>, <code className="text-white">enquiries</code>, <code className="text-white">settings</code>.
            </p>
          </div>

          <div className="bg-[#2E6F5E] p-4 rounded-xl border border-[#E9D49B]/20 space-y-2">
            <div className="flex items-center gap-2 text-[#E9D49B] text-xs font-semibold uppercase">
              <Cloud className="w-4 h-4" />
              <span>Cloud Storage CDN</span>
            </div>
            <p className="text-[11px] text-[#F5F0E4]/70">
              Replace IndexedDB in <code className="text-white">MediaService.ts</code> with S3 or Supabase Storage bucket for CDN delivery.
            </p>
          </div>

          <div className="bg-[#2E6F5E] p-4 rounded-xl border border-[#E9D49B]/20 space-y-2">
            <div className="flex items-center gap-2 text-[#E9D49B] text-xs font-semibold uppercase">
              <Lock className="w-4 h-4" />
              <span>Production Auth</span>
            </div>
            <p className="text-[11px] text-[#F5F0E4]/70">
              Replace local presentation authentication in <code className="text-white">AuthService.ts</code> with JWT sessions & role-based RBAC.
            </p>
          </div>
        </div>

        {/* Files to Modify in Phase 2 */}
        <div className="pt-4 border-t border-[#E9D49B]/15 space-y-2 text-xs">
          <span className="font-semibold text-[#E9D49B] block">
            Target Service Modules for Phase 2 Implementation:
          </span>
          <ul className="space-y-1.5 text-[11px] text-[#F5F0E4]/75 list-disc list-inside font-mono">
            <li>src/services/ProductService.ts → Query remote Postgres table</li>
            <li>src/services/ProjectService.ts → Query remote Postgres table</li>
            <li>src/services/EnquiryService.ts → Insert to DB & dispatch email/SMS notification</li>
            <li>src/services/MediaService.ts → Upload directly to Cloud Storage CDN bucket</li>
            <li>src/services/AuthService.ts → Secure NextAuth / Supabase Auth tokens</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
