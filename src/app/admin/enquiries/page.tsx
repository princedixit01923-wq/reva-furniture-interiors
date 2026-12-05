'use client';

import React, { useState } from 'react';
import {
  Inbox,
  Phone,
  Mail,
  Calendar,
  CheckCircle,
  Clock,
  Trash2,
  Search,
  MessageCircle,
  Tag,
  ExternalLink,
} from 'lucide-react';
import { useData } from '@/context/DataContext';
import { Enquiry } from '@/types';

export default function AdminEnquiriesPage() {
  const { enquiries, updateEnquiryStatus, deleteEnquiry } = useData();

  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);

  const filteredEnquiries = enquiries.filter((e) => {
    if (filterStatus !== 'all' && e.status !== filterStatus) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        e.name.toLowerCase().includes(q) ||
        e.phone.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        e.service.toLowerCase().includes(q) ||
        e.message.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Delete enquiry from "${name}"?`)) {
      deleteEnquiry(id);
      if (selectedEnquiry?.id === id) {
        setSelectedEnquiry(null);
      }
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-serif font-bold text-[#2E6F5E]">
            Customer Inquiries & Leads
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Real-time contact requests captured from the website. Connect directly via WhatsApp or Phone.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {['all', 'pending', 'contacted', 'completed'].map((status) => {
            const count =
              status === 'all'
                ? enquiries.length
                : enquiries.filter((e) => e.status === status).length;

            return (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider capitalize transition-all ${
                  filterStatus === status
                    ? 'bg-[#2E6F5E] text-[#E9D49B] shadow'
                    : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                {status} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Search Input */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by client name, phone, or service..."
            className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#2E6F5E]"
          />
        </div>
        <span className="text-xs text-gray-500">
          Showing {filteredEnquiries.length} of {enquiries.length} leads
        </span>
      </div>

      {/* Inquiries Table */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        {filteredEnquiries.length === 0 ? (
          <div className="p-16 text-center space-y-3">
            <Inbox className="w-12 h-12 text-gray-300 mx-auto" />
            <p className="text-sm text-gray-500">No enquiries match the selected filter.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF8F5] border-b border-gray-200 text-gray-600 font-serif uppercase tracking-wider">
                <tr>
                  <th className="py-3.5 px-4">Client Name & Date</th>
                  <th className="py-3.5 px-4">Contact Coordinates</th>
                  <th className="py-3.5 px-4">Service Required</th>
                  <th className="py-3.5 px-4">Message Summary</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredEnquiries.map((enq) => {
                  const cleanPhone = enq.phone.replace(/[^0-9]/g, '');
                  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                    `Hello ${enq.name}, thank you for contacting REVA Furniture & Interiors regarding ${enq.service}.`
                  )}`;

                  return (
                    <tr key={enq.id} className="hover:bg-gray-50/80 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-gray-900 text-sm">{enq.name}</div>
                        <div className="text-[11px] text-gray-400 mt-0.5">
                          {new Date(enq.createdAt).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </div>
                      </td>

                      <td className="py-3.5 px-4 space-y-1">
                        <a
                          href={`tel:${enq.phone}`}
                          className="font-medium text-[#2E6F5E] hover:underline flex items-center gap-1.5"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>{enq.phone}</span>
                        </a>
                        {enq.email && (
                          <a
                            href={`mailto:${enq.email}`}
                            className="text-gray-500 hover:underline flex items-center gap-1.5 text-[11px]"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>{enq.email}</span>
                          </a>
                        )}
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="bg-[#2E6F5E]/10 text-[#2E6F5E] px-2.5 py-1 rounded font-medium text-[11px]">
                          {enq.service}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 max-w-xs">
                        <p className="text-gray-600 line-clamp-2 italic text-xs">
                          &ldquo;{enq.message || 'No additional message.'}&rdquo;
                        </p>
                      </td>

                      <td className="py-3.5 px-4">
                        <select
                          value={enq.status}
                          onChange={(e) =>
                            updateEnquiryStatus(enq.id, e.target.value as Enquiry['status'])
                          }
                          className={`text-[11px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider border-0 focus:ring-1 focus:ring-[#2E6F5E] cursor-pointer ${
                            enq.status === 'pending'
                              ? 'bg-amber-100 text-amber-800'
                              : enq.status === 'contacted'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-green-100 text-green-800'
                          }`}
                        >
                          <option value="pending">Pending</option>
                          <option value="contacted">Contacted</option>
                          <option value="completed">Completed</option>
                        </select>
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366] hover:text-white rounded transition-colors"
                            title="Chat on WhatsApp"
                          >
                            <MessageCircle className="w-4 h-4" />
                          </a>

                          <button
                            onClick={() => handleDelete(enq.id, enq.name)}
                            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
