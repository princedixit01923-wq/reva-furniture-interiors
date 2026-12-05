'use client';

import React from 'react';
import Image from 'next/image';
import {
  Phone,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { useData } from '@/context/DataContext';
import { RevaLogo } from '@/components/brand/RevaLogo';
import { WhatsAppButton } from '@/components/common/WhatsAppButton';

export default function AboutPage() {
  const { settings } = useData();

  const processSteps = settings?.aboutProcess || [
    {
      step: '01',
      title: 'Free Site Visit & Measurement',
      description: 'Mr. Kishor Suthar visits your home, villa, or office to take laser-accurate room dimensions and understand your daily space needs.',
    },
    {
      step: '02',
      title: 'Space Planning & Clear Contract Quote',
      description: 'We prepare practical layouts for wardrobes, sofas, ceilings, and lighting along with a transparent, itemized contract quotation.',
    },
    {
      step: '03',
      title: 'Genuine Material Selection',
      description: 'Inspect BWP waterproof plywood, teakwood, waterproof outdoor fabrics, laminates, and Blum hardware samples in person.',
    },
    {
      step: '04',
      title: 'Workshop & On-Site Execution',
      description: 'Our master carpenters, POP artisans, and electricians execute every detail simultaneously under daily supervision.',
    },
    {
      step: '05',
      title: 'Ready-to-Move Handover',
      description: 'Complete installation of wardrobes, sofas, curtains, balcony decks, and foyer units—cleaned, tested, and ready for use.',
    },
  ];

  const allServices = [
    'Wardrobe & Sofa Systems',
    'Living Room Furniture & TV Units',
    'Kids Furniture & Study Suites',
    'Dressing Areas & Vanities',
    'Terrace Waterproof Leisure Sofas',
    'Balcony Area Makeovers & Swings',
    'Foyer & Entrance Shoe Cabinets',
    'Office Workspaces & Director Desks',
    'POP Ceilings, Electrical & Curtains',
  ];

  return (
    <div className="bg-[#F6FAF7] min-h-screen">
      {/* Editorial Hero Banner */}
      <section className="bg-gradient-to-br from-[#2E6F5E] via-[#3F8470] to-[#5CA38B] text-white py-16 sm:py-20 lg:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1E4F41]/50 border border-[#E9D49B]/40 text-xs font-serif tracking-widest text-[#E9D49B] uppercase mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Furniture Contractor &amp; Interior Partner</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium leading-tight text-white">
            Honest Carpentry. Complete Contracts.
          </h1>

          <p className="font-script text-2xl sm:text-3xl text-[#E9D49B] mt-4">
            From Concept to Comfort.
          </p>

          <p className="text-[#EBF5EE] text-sm sm:text-base leading-relaxed mt-6">
            REVA Furniture &amp; Interiors is built for families, villa owners, and businesses seeking a trustworthy single-point furniture contractor—combining workshop precision with complete turnkey interior execution.
          </p>
        </div>

        <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#D5ECDF]/20 blur-3xl pointer-events-none" />
      </section>

      {/* Brand Philosophy Section */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#2E6F5E] block">
                Our Approach to Furniture Contracting
              </span>

              <h2 className="text-3xl sm:text-4xl font-serif text-[#1B4338] font-medium leading-tight">
                {settings?.aboutHeadline || 'Your Trusted Furniture Contractor & Turnkey Interior Partner'}
              </h2>

              <p className="text-gray-700 leading-relaxed font-sans text-sm sm:text-base">
                {settings?.aboutPhilosophy ||
                  'At REVA, we bridge the gap between a reliable local furniture contractor and a luxury design studio. Clients deal directly with Mr. Kishor Suthar for transparent material sourcing, custom measurements, and timely turnkey execution—without middlemen markups.'}
              </p>

              {/* Services grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {allServices.map((srv) => (
                  <div key={srv} className="flex items-center gap-2 text-xs font-semibold text-[#1B4338] bg-[#EAF5EE] px-3 py-2 rounded-lg border border-[#4D947E]/20">
                    <CheckCircle2 className="w-4 h-4 text-[#2E6F5E] shrink-0" />
                    <span>{srv}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-[#EAF5EE]">
                <Image
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                  alt="REVA Interior Craftsmanship"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Introduction Section */}
      <section className="py-20 lg:py-24 bg-gradient-to-br from-[#235749] to-[#3B7B67] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Founder Visual Card */}
            <div className="lg:col-span-5 relative">
              <div className="bg-[#1D4B3E]/90 p-8 sm:p-10 rounded-2xl border border-[#E9D49B]/35 shadow-2xl space-y-6">
                <RevaLogo variant="full" theme="gold-on-dark" showIcons={true} />

                <div className="pt-6 border-t border-white/15 text-center space-y-2">
                  <h3 className="text-2xl font-serif text-white font-semibold">
                    Mr. Kishor Suthar
                  </h3>
                  <p className="text-sm font-serif italic text-[#E9D49B]">
                    Founder &amp; Lead Furniture Contractor
                  </p>
                  <p className="text-xs text-[#D5ECDF] pt-1 font-sans">
                    Sector 5, Gandhidham, Kutch, Gujarat
                  </p>
                </div>

                <div className="pt-4 flex flex-col gap-2">
                  <a
                    href="tel:+918849110111"
                    className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#E9D49B] hover:bg-[#F4E7C5] text-[#1D4B3E] text-xs font-bold tracking-wider uppercase transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Direct Call: +91 88491 10111</span>
                  </a>
                  <a
                    href="tel:+919427719745"
                    className="flex items-center justify-center gap-2 py-2 px-4 rounded text-[#D5ECDF] hover:text-white text-xs transition-colors"
                  >
                    <span>Alternate: +91 94277 19745</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Founder Message */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#E9D49B] block">
                Leadership &amp; Site Supervision
              </span>

              <h2 className="text-3xl sm:text-4xl font-serif text-white font-medium leading-tight">
                Personal On-Site Supervision for Every Home, Villa &amp; Office Contract.
              </h2>

              <p className="text-[#EBF5EE] leading-relaxed font-sans text-sm sm:text-base">
                Mr. Kishor Suthar founded REVA Furniture &amp; Interiors to give homeowners and business owners in Gandhidham and Kutch a dependable, transparent way to get custom furniture and full interior contracts done without juggling multiple carpenters, electricians, and POP workers.
              </p>

              <p className="text-[#EBF5EE] leading-relaxed font-sans text-sm sm:text-base">
                Whether you need a weatherproof terrace sofa set, a space-saving wardrobe-cum-sofa, kids study furniture, a welcoming foyer unit, or an entire office setup—every measurement, material sheet, and final hinge alignment is personally checked before handover.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="p-4 rounded-xl bg-white/10 border border-[#D5ECDF]/25">
                  <h4 className="text-sm font-serif text-[#E9D49B] font-semibold mb-1">
                    Gandhidham Studio &amp; Workshop
                  </h4>
                  <p className="text-xs text-[#D5ECDF]">
                    Located centrally at Plot No. 108, Sector 5 for face-to-face material selection.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/10 border border-[#D5ECDF]/25">
                  <h4 className="text-sm font-serif text-[#E9D49B] font-semibold mb-1">
                    End-to-End Accountability
                  </h4>
                  <p className="text-xs text-[#D5ECDF]">
                    One contractor responsible for carpentry, upholstery, POP, electrical, and curtains.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Step Process Section */}
      <section className="py-20 lg:py-24 bg-[#F6FAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-serif uppercase tracking-[0.25em] text-[#2E6F5E] font-bold">
              Step-by-Step Execution
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#1B4338]">
              Our 5-Step Contract Work Process
            </h2>
            <p className="text-sm text-gray-600">
              How we take your project from raw walls to finished comfort.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 lg:gap-6">
            {processSteps.map((step, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-[#4D947E]/25 shadow-sm hover:shadow-luxury transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="text-3xl font-serif font-bold text-[#4D947E] mb-4">
                    {step.step}
                  </div>
                  <h3 className="font-serif text-base font-bold text-[#1B4338] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-sans">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio CTA Strip */}
      <section className="py-16 bg-gradient-to-r from-[#2E6F5E] to-[#4D947E] text-white">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl font-serif text-white">
            Discuss Your Furniture Contract with Mr. Kishor Suthar
          </h2>
          <p className="text-sm text-[#EBF5EE] max-w-lg mx-auto">
            Visit our Gandhidham studio to review plywood samples, waterproof outdoor fabrics, and custom project estimates.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <WhatsAppButton label="Message on WhatsApp" className="py-3 px-6" />
            <a
              href="tel:+918849110111"
              className="inline-flex items-center gap-2 bg-[#E9D49B] text-[#1D4B3E] hover:bg-[#F4E7C5] px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Call +91 88491 10111</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
