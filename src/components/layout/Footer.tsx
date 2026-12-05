'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Instagram, ArrowRight } from 'lucide-react';
import { RevaLogo } from '../brand/RevaLogo';
import { useData } from '@/context/DataContext';

export const Footer: React.FC = () => {
  const { settings } = useData();

  return (
    <footer className="bg-gradient-to-b from-[#235749] to-[#1A4237] text-[#F5F0E4] border-t border-[#D5ECDF]/25 relative overflow-hidden">
      {/* Decorative Gold Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#E9D49B] to-transparent opacity-70" />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 md:pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-14">
          {/* Column 1: Brand & Logo */}
          <div className="space-y-5">
            <div className="flex flex-col items-start">
              <RevaLogo variant="full" theme="gold-on-dark" showIcons={true} />
            </div>
            <p className="text-sm text-[#D5ECDF]/85 leading-relaxed font-sans mt-4">
              Your dedicated furniture contractor and interior execution partner for Homes, Luxury Villas, Bungalows, and Corporate Offices across Gandhidham &amp; Kutch.
            </p>
            <div className="pt-1">
              <span className="text-xs uppercase tracking-widest text-[#E9D49B] font-semibold block mb-1">
                Founder &amp; Furniture Contractor
              </span>
              <span className="text-base font-serif text-white tracking-wide">
                Mr. Kishor Suthar
              </span>
            </div>
          </div>

          {/* Column 2: Specialized Furniture & Contract Work */}
          <div>
            <h4 className="text-sm font-serif tracking-[0.18em] uppercase text-[#E9D49B] mb-5 font-semibold flex items-center gap-2">
              <span>Furniture &amp; Contracts</span>
              <span className="h-[1px] flex-1 bg-[#D5ECDF]/20"></span>
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#D5ECDF]/85">
              {[
                'Wardrobe & Sofa Systems',
                'Living Rooms & TV Units',
                'Kids Furniture & Study Suites',
                'Dressing Areas & Vanities',
                'Terrace Waterproof Sofas',
                'Balcony Area Makeovers',
                'Foyer & Entrance Units',
                'Office Furniture Spaces',
                'POP, Electrical & Curtains',
              ].map((srv) => (
                <li key={srv} className="hover:text-[#E9D49B] transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E9D49B] shrink-0"></span>
                  <span>{srv}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Navigation (Customer Only) */}
          <div>
            <h4 className="text-sm font-serif tracking-[0.18em] uppercase text-[#E9D49B] mb-5 font-semibold flex items-center gap-2">
              <span>Explore REVA</span>
              <span className="h-[1px] flex-1 bg-[#D5ECDF]/20"></span>
            </h4>
            <ul className="space-y-3 text-sm text-[#D5ECDF]/85">
              <li>
                <Link href="/" className="hover:text-[#E9D49B] transition-colors inline-flex items-center gap-2 group">
                  <ArrowRight className="w-3.5 h-3.5 text-[#E9D49B] group-hover:translate-x-1 transition-transform" />
                  <span>Home Showcase</span>
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#E9D49B] transition-colors inline-flex items-center gap-2 group">
                  <ArrowRight className="w-3.5 h-3.5 text-[#E9D49B] group-hover:translate-x-1 transition-transform" />
                  <span>Furniture Catalogue</span>
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-[#E9D49B] transition-colors inline-flex items-center gap-2 group">
                  <ArrowRight className="w-3.5 h-3.5 text-[#E9D49B] group-hover:translate-x-1 transition-transform" />
                  <span>Contract Projects Portfolio</span>
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#E9D49B] transition-colors inline-flex items-center gap-2 group">
                  <ArrowRight className="w-3.5 h-3.5 text-[#E9D49B] group-hover:translate-x-1 transition-transform" />
                  <span>About REVA &amp; Process</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#E9D49B] transition-colors inline-flex items-center gap-2 group">
                  <ArrowRight className="w-3.5 h-3.5 text-[#E9D49B] group-hover:translate-x-1 transition-transform" />
                  <span>Book Free Site Measurement</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Studio Coordinates */}
          <div>
            <h4 className="text-sm font-serif tracking-[0.18em] uppercase text-[#E9D49B] mb-5 font-semibold flex items-center gap-2">
              <span>Studio Coordinates</span>
              <span className="h-[1px] flex-1 bg-[#D5ECDF]/20"></span>
            </h4>
            <div className="space-y-4 text-sm text-[#D5ECDF]/90">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#E9D49B] shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  {settings?.contactAddress || 'Plot No. 108, 1st Floor, Sector 5, Gandhidham, Kutch, Gujarat - 370201'}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#E9D49B] shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+918849110111" className="hover:text-[#E9D49B] transition-colors">
                    +91 88491 10111
                  </a>
                  <a href="tel:+919427719745" className="hover:text-[#E9D49B] transition-colors">
                    +91 94277 19745
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#E9D49B] shrink-0" />
                <a href={`mailto:${settings?.contactEmail || 'revafurnishers23@gmail.com'}`} className="hover:text-[#E9D49B] transition-colors break-all">
                  {settings?.contactEmail || 'revafurnishers23@gmail.com'}
                </a>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <Instagram className="w-4 h-4 text-[#E9D49B] shrink-0" />
                <a
                  href={`https://instagram.com/${settings?.instagramHandle || 'revaainteriors'}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E9D49B] transition-colors"
                >
                  @{settings?.instagramHandle || 'revaainteriors'}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar with right margin so floating WhatsApp button never overlaps */}
        <div className="pt-8 border-t border-[#D5ECDF]/20 flex flex-col md:flex-row items-center justify-between text-xs text-[#D5ECDF]/75 gap-4 md:pr-36">
          <p>
            © {new Date().getFullYear()} REVA Furniture &amp; Interiors. Directed by Mr. Kishor Suthar.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-[#E9D49B] font-serif tracking-wider">
              From Concept to Comfort
            </span>
            <span>•</span>
            <span>Homes • Villas • Offices</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
