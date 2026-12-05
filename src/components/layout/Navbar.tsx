'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, Mail, MapPin, Menu, X, ArrowUpRight } from 'lucide-react';
import { RevaLogo } from '../brand/RevaLogo';
import { WhatsAppButton } from '../common/WhatsAppButton';
import { useData } from '@/context/DataContext';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { settings } = useData();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Furniture', href: '/products' },
    { name: 'Projects', href: '/portfolio' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Top Light-Mint Dual-Tone Contact & Location Bar (Customer Facing Only) */}
      <div className="bg-[#D5ECDF] text-[#1D4B3E] text-xs py-2 px-4 border-b border-[#4D947E]/25 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 min-w-0">
            <span className="flex items-center gap-1.5 font-medium whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-[#2E6F5E] shrink-0" />
              <span>Homes • Villas • Offices | Gandhidham, Kutch</span>
            </span>
            <span className="hidden lg:flex items-center gap-1.5 whitespace-nowrap">
              <Mail className="w-3.5 h-3.5 text-[#2E6F5E] shrink-0" />
              <a
                href={`mailto:${settings?.contactEmail || 'revafurnishers23@gmail.com'}`}
                className="hover:underline font-medium"
              >
                {settings?.contactEmail || 'revafurnishers23@gmail.com'}
              </a>
            </span>
          </div>

          <div className="flex items-center gap-3 font-semibold whitespace-nowrap shrink-0">
            <Phone className="w-3.5 h-3.5 text-[#2E6F5E] shrink-0" />
            <a href="tel:+918849110111" className="hover:text-[#2E6F5E] transition-colors">
              +91 88491 10111
            </a>
            <span className="text-[#4D947E]/60">/</span>
            <a href="tel:+919427719745" className="hover:text-[#2E6F5E] transition-colors">
              +91 94277 19745
            </a>
          </div>
        </div>
      </div>

      {/* Main Dual-Tone Sage Navigation Bar */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-gradient-to-r from-[#2E6F5E]/95 to-[#3D826E]/95 backdrop-blur-md shadow-lg py-2.5 border-b border-[#D5ECDF]/25'
            : 'bg-gradient-to-r from-[#2E6F5E] to-[#428873] py-3 border-b border-[#D5ECDF]/20'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="group flex items-center shrink-0">
            <RevaLogo
              variant="full"
              theme="gold-on-dark"
              className="transform group-hover:scale-[1.02] transition-transform"
            />
          </Link>

          {/* Desktop & Landscape Tablet Navigation Links */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-8">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-xs xl:text-sm tracking-wider xl:tracking-widest uppercase font-medium transition-all duration-200 relative py-1.5 whitespace-nowrap ${
                    active ? 'text-[#E9D49B] font-semibold' : 'text-white/90 hover:text-[#E9D49B]'
                  }`}
                >
                  {link.name}
                  {active && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#E9D49B] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action CTAs — Crisp Single-Line Non-Wrapping Buttons */}
          <div className="hidden lg:flex items-center gap-2.5 xl:gap-3 shrink-0">
            <WhatsAppButton
              label="WhatsApp"
              className="py-2 px-3 xl:px-3.5 text-xs uppercase tracking-wider border border-white/20"
            />
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 bg-[#E9D49B] text-[#1D4B3E] hover:bg-[#F4E7C5] px-3 xl:px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-sm whitespace-nowrap shrink-0"
            >
              <span>Free Site Visit</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <WhatsAppButton variant="icon" />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#E9D49B] hover:text-white rounded-md focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu (Customer Facing Only) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col bg-gradient-to-b from-[#2E6F5E] to-[#215447] text-white animate-fadeIn">
          <div className="p-4 flex items-center justify-between border-b border-white/15">
            <RevaLogo variant="full" theme="gold-on-dark" />
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-[#E9D49B] hover:text-white"
              aria-label="Close Menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col justify-between">
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-lg font-serif tracking-wider uppercase py-2.5 border-b border-white/15 flex items-center justify-between ${
                    isActive(link.href) ? 'text-[#E9D49B] font-semibold' : 'text-white/90'
                  }`}
                >
                  <span>{link.name}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-60" />
                </Link>
              ))}
            </div>

            <div className="pt-8 border-t border-white/15 space-y-4">
              <WhatsAppButton label="Get Free Estimate on WhatsApp" className="w-full justify-center py-3" />
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#E9D49B] text-[#1D4B3E] py-3 rounded-lg text-xs font-bold uppercase tracking-widest"
              >
                <span>Book Free Site Visit</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <div className="text-xs text-[#D5ECDF] space-y-1 pt-2">
                <p>Call: +91 88491 10111 / +91 94277 19745</p>
                <p>Gandhidham, Kutch, Gujarat - 370201</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
