'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useData } from '@/context/DataContext';

interface WhatsAppButtonProps {
  productName?: string;
  className?: string;
  label?: string;
  variant?: 'floating' | 'button' | 'icon';
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  productName,
  className = '',
  label = 'Enquire on WhatsApp',
  variant = 'button',
}) => {
  const { settings } = useData();

  const cleanNumber = (settings?.whatsappNumber || '918849110111').replace(/[^0-9]/g, '');

  const message = productName
    ? `Hello REVA Furniture & Interiors, I am interested in ${productName}. Please share more details and pricing.`
    : `Hello REVA Furniture & Interiors, I would like to enquire about your furniture contract and interior design services.`;

  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;

  if (variant === 'floating') {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with REVA Interiors"
        title="Chat on WhatsApp"
        className={`fixed bottom-5 right-5 z-40 flex items-center gap-2.5 bg-[#1D8A56] hover:bg-[#166E44] text-white p-3.5 sm:px-4 sm:py-3 rounded-full shadow-xl transition-all duration-300 hover:scale-105 group border border-[#D5ECDF]/40 whitespace-nowrap ${className}`}
      >
        <MessageCircle className="w-5 h-5 fill-white stroke-none group-hover:rotate-12 transition-transform shrink-0" />
        <span className="font-semibold text-xs tracking-wide hidden md:inline-block">
          WhatsApp Us
        </span>
      </a>
    );
  }

  if (variant === 'icon') {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className={`p-2 rounded-full bg-white/15 text-[#E9D49B] hover:bg-[#1D8A56] hover:text-white transition-all duration-300 shrink-0 ${className}`}
      >
        <MessageCircle className="w-5 h-5 fill-current stroke-none" />
      </a>
    );
  }

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 bg-[#1D8A56] hover:bg-[#166E44] text-white px-4 py-2.5 rounded-lg font-semibold text-xs transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 whitespace-nowrap shrink-0 ${className}`}
    >
      <MessageCircle className="w-4 h-4 fill-white stroke-none shrink-0" />
      <span>{label}</span>
    </a>
  );
};
