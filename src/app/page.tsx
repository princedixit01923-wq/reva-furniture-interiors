'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Phone,
  Layers,
  Compass,
  ShieldCheck,
  Send,
  Home as HomeIcon,
  Building2,
  Briefcase,
  Sofa,
  Sun,
  Trees,
  DoorOpen,
  Baby,
  Sparkle,
  Ruler,
  ClipboardCheck,
  Wrench,
  KeyRound,
} from 'lucide-react';
import { useData } from '@/context/DataContext';
import { RevaLogo } from '@/components/brand/RevaLogo';
import { InteractiveSpaceShowcase } from '@/components/3d/InteractiveSpaceShowcase';
import { Tilt3DCard } from '@/components/ui/Tilt3DCard';
import { WhatsAppButton } from '@/components/common/WhatsAppButton';

export default function HomePage() {
  const { products, projects, settings, addEnquiry } = useData();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Complete Home / Villa Furniture Contract',
    message: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const featuredProducts = products.filter((p) => p.isFeatured && p.isPublished).slice(0, 4);
  const featuredProjects = projects.filter((p) => p.isPublished).slice(0, 3);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    addEnquiry({
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      service: formData.service,
      message: formData.message,
    });

    setFormSubmitted(true);
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: 'Complete Home / Villa Furniture Contract',
      message: '',
    });

    setTimeout(() => setFormSubmitted(false), 6000);
  };

  const contractSpaces = [
    {
      title: 'Homes & Apartments',
      subtitle: '1BHK, 2BHK, 3BHK & Penthouse Contracts',
      desc: 'Complete space-maximizing carpentry contracts—from modular kitchens, wardrobes, and beds to foyer units, kids rooms, and balcony makeovers.',
      image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1000&q=80',
      icon: HomeIcon,
      points: ['Wardrobes, Beds & Sofas', 'Living & Foyer Makeovers', 'POP Ceiling & Curtains'],
    },
    {
      title: 'Luxury Villas & Bungalows',
      subtitle: 'End-to-End Turnkey Furniture Contracts',
      desc: 'Grand architectural interiors built on contract—bespoke living salons, walk-in dressing chambers, mandirs, and waterproof terrace lounge setups.',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80',
      icon: Building2,
      points: ['Full-House Carpentry & POP', 'Dressing Areas & Terrace Sofas', 'Single Contractor Accountability'],
    },
    {
      title: 'Offices & Commercial Spaces',
      subtitle: 'Corporate, Clinics, Studios & Showrooms',
      desc: 'Functional, executive-grade commercial furniture contracts engineered for durability, clean wire management, and impressive client reception.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80',
      icon: Briefcase,
      points: ['Director Desks & Workstations', 'Conference & Reception Counters', 'Acoustic Partitions & Storage'],
    },
  ];

  const specializedServices = [
    {
      title: 'Wardrobe & Sofa Systems',
      desc: 'Floor-to-ceiling sliding & hinged wardrobes plus space-saving wardrobe-cum-sofa lounge bays tailored to exact room walls.',
      icon: Layers,
      tag: 'Space Smart',
      categoryLink: '/products?cat=Wardrobe+%26+Sofa',
    },
    {
      title: 'Living Rooms',
      desc: 'Custom L-shape & Chesterfield sofas, floating TV consoles, fluted acoustic wall panels, and statement marble center tables.',
      icon: Sofa,
      tag: 'Centerpiece',
      categoryLink: '/products?cat=Living+Room',
    },
    {
      title: 'Kids Furniture',
      desc: 'Child-safe rounded-edge bunk beds, staircase toy storage, ergonomic study desks, and colorful modular wardrobes built to grow.',
      icon: Baby,
      tag: 'Safe & Playful',
      categoryLink: '/products?cat=Kids+Furniture',
    },
    {
      title: 'Dressing Areas',
      desc: 'Walk-in closets, backlit vanity mirrors, velvet jewelry drawers, tinted glass display cabinets, and upholstered vanity seating.',
      icon: Sparkle,
      tag: 'Walk-In Luxury',
      categoryLink: '/products?cat=Dressing+Areas',
    },
    {
      title: 'Terrace Waterproof Sofas',
      desc: 'All-weather outdoor leisure sofas made with rust-proof aluminum, quick-dry reticulated foam, and rain-proof UV fabrics.',
      icon: Sun,
      tag: '100% Weatherproof',
      categoryLink: '/products?cat=Terrace+%26+Waterproof+Sofas',
    },
    {
      title: 'Balcony Area Makeover',
      desc: 'Turn compact balconies into tranquil retreats with solid teak swings (jhulas), WPC wooden decking tiles, and bistro seating.',
      icon: Trees,
      tag: 'Outdoor Retreat',
      categoryLink: '/products?cat=Balcony+Makeover',
    },
    {
      title: 'Foyer Area',
      desc: 'Welcoming entrance solutions with ventilated shoe cabinets, sit-on benches, decorative jali partitions, and backlit mirror consoles.',
      icon: DoorOpen,
      tag: 'First Impression',
      categoryLink: '/products?cat=Foyer+Area',
    },
    {
      title: 'Office Furniture Spaces',
      desc: 'Executive director desks, modular team workstations, boardroom conference tables, storage credenzas, and reception counters.',
      icon: Briefcase,
      tag: 'Commercial',
      categoryLink: '/products?cat=Office+Furniture',
    },
    {
      title: 'Turnkey POP, Electrical & Curtains',
      desc: 'Complete contract support including architectural POP ceilings, LED profile lighting, electrical wiring, and motorized curtains.',
      icon: Compass,
      tag: 'Full Contract',
      categoryLink: '/portfolio',
    },
  ];

  const contractSteps = [
    {
      step: '01',
      title: 'Free Site Visit & Measurement',
      desc: 'Mr. Kishor Suthar visits your home, villa, or office to inspect the site and take exact wall-to-wall dimensions.',
      icon: Ruler,
    },
    {
      step: '02',
      title: 'Design Plan & Transparent Quote',
      desc: 'Get clear room layouts, laminate/fabric samples, and an itemized contract budget with zero hidden surprises.',
      icon: ClipboardCheck,
    },
    {
      step: '03',
      title: 'Workshop & On-Site Execution',
      desc: 'Our skilled carpenters, POP team, and electricians build with BWP waterproof ply and seasoned timber under daily supervision.',
      icon: Wrench,
    },
    {
      step: '04',
      title: 'On-Time Turnkey Handover',
      desc: 'Every wardrobe door, sofa cushion, balcony deck, and light fixture is tested and handed over ready to use.',
      icon: KeyRound,
    },
  ];

  return (
    <div className="flex flex-col w-full overflow-x-hidden bg-[#F6FAF7]">
      {/* ============================================================== */}
      {/* 1. HERO SECTION — LIGHT GREEN DUAL-TONE WITH 3D SPACE DECK     */}
      {/* ============================================================== */}
      <section className="relative py-14 lg:py-20 bg-gradient-to-br from-[#2E6F5E] via-[#3F8470] to-[#5CA38B] text-white flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D5ECDF_1.2px,transparent_1.2px)] [background-size:26px_26px] pointer-events-none" />
        <div className="absolute -top-28 -right-28 w-[420px] h-[420px] rounded-full bg-[#D5ECDF]/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-24 w-[380px] h-[380px] rounded-full bg-[#1D4B3E]/40 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            {/* Left Column: Marketing-Focused Contractor Value Proposition */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 space-y-6 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1D4B3E]/45 backdrop-blur-sm border border-[#E9D49B]/50 text-xs font-serif tracking-widest text-[#E9D49B] uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Homes • Villas • Offices • Turnkey Contracts</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.3rem] font-serif font-medium leading-[1.13] tracking-tight text-white">
                Transform Your Space.
                <br />
                <span className="italic font-normal text-[#E9D49B]">Elevate Your Lifestyle.</span>
              </h1>

              <div className="space-y-3">
                <p className="font-script text-2xl sm:text-3xl text-[#E9D49B] tracking-wide">
                  From Concept to Comfort.
                </p>
                <p className="text-sm sm:text-base text-[#EBF5EE] max-w-xl mx-auto lg:mx-0 font-sans leading-relaxed">
                  Directed by <strong className="text-white font-semibold">Mr. Kishor Suthar</strong>, REVA undertakes complete custom furniture &amp; interior contracts for <strong className="text-[#E9D49B] font-medium">homes, luxury villas, and modern offices</strong>—crafted from raw timber to final comfort.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="pt-1 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <Link
                  href="/products"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#E9D49B] hover:bg-[#F4E7C5] text-[#1D4B3E] px-7 py-3.5 rounded-lg font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-lg group whitespace-nowrap"
                >
                  <span>Explore Our Collection</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/portfolio"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white/15 hover:bg-white/25 border border-[#D5ECDF]/60 text-white px-7 py-3.5 rounded-lg font-semibold text-xs uppercase tracking-widest transition-all duration-300 backdrop-blur-sm whitespace-nowrap"
                >
                  <span>Discover Our Projects</span>
                </Link>
              </div>

              {/* Trust Highlights Strip */}
              <div className="pt-5 border-t border-[#D5ECDF]/25 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 text-left max-w-lg mx-auto lg:mx-0">
                <div className="bg-[#1E4F41]/45 px-3 py-2.5 rounded-lg border border-[#D5ECDF]/20">
                  <span className="text-[#E9D49B] font-serif font-bold text-xs block">Direct Contract</span>
                  <span className="text-[11px] text-[#D5ECDF]">Zero Middlemen</span>
                </div>
                <div className="bg-[#1E4F41]/45 px-3 py-2.5 rounded-lg border border-[#D5ECDF]/20">
                  <span className="text-[#E9D49B] font-serif font-bold text-xs block">Free Site Visit</span>
                  <span className="text-[11px] text-[#D5ECDF]">Exact Measurements</span>
                </div>
                <div className="bg-[#1E4F41]/45 px-3 py-2.5 rounded-lg border border-[#D5ECDF]/20">
                  <span className="text-[#E9D49B] font-serif font-bold text-xs block">All Spaces</span>
                  <span className="text-[11px] text-[#D5ECDF]">Home, Villa &amp; Office</span>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Interactive 3D-Effect Space Showcase */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="lg:col-span-6 w-full"
            >
              <InteractiveSpaceShowcase />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. WHO WE BUILD FOR — CONTRACTING FOR HOMES, VILLAS & OFFICES  */}
      {/* ============================================================== */}
      <section className="py-16 lg:py-24 bg-[#F6FAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-14 space-y-3"
          >
            <span className="text-xs font-serif uppercase tracking-[0.25em] text-[#2E6F5E] font-bold">
              Furniture Contracting Specialists
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#1F4A3E] font-medium">
              Complete Furniture Contracts For Every Space
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Whether you are furnishing a brand-new flat, building a luxury villa, or setting up a corporate office, we handle the entire furniture &amp; interior contract under one reliable roof.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {contractSpaces.map((space, idx) => {
              const IconComp = space.icon;
              return (
                <Tilt3DCard key={idx} intensity={5}>
                  <div className="h-full bg-white rounded-2xl overflow-hidden border border-[#4D947E]/25 shadow-sm hover:shadow-luxury transition-shadow duration-300 flex flex-col justify-between group">
                    <div>
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Image
                          src={space.image}
                          alt={space.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1D4B3E]/85 via-[#1D4B3E]/20 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 text-white">
                          <div className="p-2.5 rounded-lg bg-[#2E6F5E] text-[#E9D49B] shadow shrink-0">
                            <IconComp className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-[10px] uppercase tracking-widest text-[#E9D49B] font-semibold block">
                              {space.subtitle}
                            </span>
                            <h3 className="text-xl font-serif font-semibold">{space.title}</h3>
                          </div>
                        </div>
                      </div>

                      <div className="p-6 space-y-4">
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                          {space.desc}
                        </p>
                        <div className="space-y-2 pt-2 border-t border-gray-100">
                          {space.points.map((pt, pIdx) => (
                            <div key={pIdx} className="flex items-center gap-2 text-xs font-medium text-[#1F4A3E]">
                              <CheckCircle2 className="w-4 h-4 text-[#4D947E] shrink-0" />
                              <span>{pt}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2">
                      <WhatsAppButton
                        productName={`Contract Quote: ${space.title}`}
                        label="Request Contract Quote"
                        className="w-full justify-center py-2.5 text-xs"
                      />
                    </div>
                  </div>
                </Tilt3DCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. SPECIALIZED FURNITURE WORK & SERVICES (LIGHT DUAL-TONE)     */}
      {/* ============================================================== */}
      <section className="py-20 lg:py-24 bg-gradient-to-br from-[#EAF5EE] via-[#DDF0E4] to-[#D2E9DC] border-y border-[#4D947E]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-serif uppercase tracking-[0.25em] text-[#2E6F5E] font-bold block">
                Room-by-Room Craftsmanship
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#1B4338] font-medium">
                Every Corner Designed &amp; Built To Order
              </h2>
              <p className="text-[#2D5E4F] font-sans text-sm sm:text-base">
                Explore our specialized custom furniture &amp; interior makeover categories—crafted to fit your exact wall sizes, lifestyle, and budget.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#2E6F5E] hover:bg-[#215447] text-[#E9D49B] px-5 py-3 rounded-lg text-xs font-bold uppercase tracking-widest transition-all shadow-md shrink-0 whitespace-nowrap"
            >
              <span>Book Free Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specializedServices.map((srv, idx) => {
              const IconComp = srv.icon;
              return (
                <Tilt3DCard key={idx} intensity={4}>
                  <div className="h-full bg-white/95 hover:bg-white border border-[#4D947E]/25 hover:border-[#2E6F5E]/50 p-6 rounded-2xl transition-all duration-300 group flex flex-col justify-between shadow-sm hover:shadow-luxury">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-[#2E6F5E] to-[#4D947E] text-[#E9D49B] group-hover:scale-105 transition-transform shadow-sm">
                          <IconComp className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] tracking-widest uppercase font-bold text-[#2E6F5E] bg-[#D5ECDF] px-3 py-1 rounded-full">
                          {srv.tag}
                        </span>
                      </div>
                      <h3 className="text-lg font-serif text-[#1B4338] font-bold mb-2 group-hover:text-[#2E6F5E] transition-colors">
                        {srv.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        {srv.desc}
                      </p>
                    </div>
                    <div className="pt-5 mt-5 border-t border-gray-100 flex items-center justify-between text-xs">
                      <Link
                        href={srv.categoryLink}
                        className="font-bold text-[#2E6F5E] hover:underline flex items-center gap-1"
                      >
                        <span>View Designs</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                      <WhatsAppButton
                        productName={srv.title}
                        label="Get Price"
                        className="py-1.5 px-3 text-[11px]"
                      />
                    </div>
                  </div>
                </Tilt3DCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. HOW OUR CONTRACT PROCESS WORKS (FOR CLIENTS & HOMEOWNERS)   */}
      {/* ============================================================== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-bold text-[#2E6F5E]">
                <span className="w-8 h-[2px] bg-[#4D947E]"></span>
                <span>Simple &amp; Transparent Contracting</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-serif text-[#1B4338] leading-tight font-medium">
                How We Turn Empty Rooms Into Finished Homes
              </h2>

              <p className="text-gray-600 leading-relaxed font-sans text-sm sm:text-base">
                {settings?.aboutText}
              </p>

              <div className="p-6 rounded-2xl bg-gradient-to-r from-[#2E6F5E] to-[#468C77] text-white shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#E9D49B] font-semibold block">
                    Direct Contractor Supervision
                  </span>
                  <span className="text-xl font-serif font-bold block mt-0.5">
                    Mr. Kishor Suthar
                  </span>
                  <span className="text-xs text-[#D5ECDF] block mt-1">
                    Call for Site Inspection: +91 88491 10111
                  </span>
                </div>
                <Link
                  href="/about"
                  className="px-4 py-2 bg-[#E9D49B] text-[#1D4B3E] rounded-lg text-xs font-bold uppercase tracking-wider shrink-0 hover:bg-[#F4E7C5] transition-colors whitespace-nowrap"
                >
                  About Us
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {contractSteps.map((st, idx) => {
                const IconComp = st.icon;
                return (
                  <Tilt3DCard key={idx} intensity={4}>
                    <div className="h-full p-6 rounded-2xl bg-[#F6FAF7] border border-[#4D947E]/25 space-y-3 hover:border-[#2E6F5E] transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-xl bg-[#D5ECDF] text-[#2E6F5E] flex items-center justify-center">
                          <IconComp className="w-5 h-5" />
                        </div>
                        <span className="text-2xl font-serif font-bold text-[#4D947E]/50">
                          {st.step}
                        </span>
                      </div>
                      <h3 className="text-base font-serif font-bold text-[#1B4338]">
                        {st.title}
                      </h3>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        {st.desc}
                      </p>
                    </div>
                  </Tilt3DCard>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 5. FEATURED FURNITURE COLLECTION                               */}
      {/* ============================================================== */}
      <section className="py-20 lg:py-24 bg-[#F6FAF7] border-t border-[#4D947E]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-xs font-serif uppercase tracking-[0.25em] text-[#2E6F5E] font-bold block mb-2">
                Workshop Catalogue
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#1B4338]">
                Featured Custom Furniture
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#2E6F5E] hover:text-[#1B4338] group"
            >
              <span>View All {products.filter((p) => p.isPublished).length} Products &amp; Space Units</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {featuredProducts.map((product) => (
              <Tilt3DCard key={product.id} intensity={5}>
                <div className="h-full bg-white rounded-2xl overflow-hidden border border-[#4D947E]/20 shadow-sm hover:shadow-luxury transition-shadow duration-300 group flex flex-col justify-between">
                  <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
                    <Image
                      src={product.images[0] || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80'}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-[#2E6F5E] text-[#E9D49B] text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded">
                      {product.category}
                    </div>
                    {!product.isAvailable && (
                      <div className="absolute top-3 right-3 bg-red-800 text-white text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded">
                        Made to Order
                      </div>
                    )}
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="font-serif text-base font-bold text-gray-900 group-hover:text-[#2E6F5E] transition-colors line-clamp-1">
                        {product.name}
                      </h3>
                      <p className="text-xs text-gray-500 line-clamp-2 mt-1">
                        {product.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                      <div>
                        <span className="text-[10px] text-gray-400 block uppercase tracking-wider">
                          Estimate
                        </span>
                        <span className="font-serif font-bold text-[#1B4338] text-sm sm:text-base">
                          {product.priceOnRequest
                            ? 'On Request'
                            : `₹${product.price.toLocaleString('en-IN')}`}
                        </span>
                      </div>

                      <WhatsAppButton
                        productName={product.name}
                        label="Enquire"
                        className="py-1.5 px-3 text-xs"
                      />
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 6. LATEST INTERIOR & CONTRACT PORTFOLIOS                       */}
      {/* ============================================================== */}
      <section className="py-20 lg:py-24 bg-gradient-to-br from-[#2E6F5E] to-[#448C76] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-xs font-serif uppercase tracking-[0.25em] text-[#E9D49B] font-semibold block mb-2">
                Turnkey Showcase
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white">
                Homes, Villas &amp; Offices Portfolio
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#E9D49B] hover:text-white group"
            >
              <span>Explore All Showcase Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {featuredProjects.map((project) => (
              <Tilt3DCard key={project.id} intensity={4}>
                <div className="h-full bg-[#1F5143] rounded-2xl overflow-hidden border border-[#D5ECDF]/25 shadow-xl group flex flex-col justify-between">
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={project.coverImage}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60" />
                      <div className="absolute bottom-3 left-3 bg-[#2E6F5E]/95 backdrop-blur-sm text-[#E9D49B] text-xs font-medium px-3 py-1 rounded">
                        {project.category}
                      </div>
                    </div>

                    <div className="p-6 pb-2">
                      <h3 className="font-serif text-lg font-medium text-white group-hover:text-[#E9D49B] transition-colors line-clamp-2">
                        {project.title}
                      </h3>
                      <p className="text-xs text-[#D5ECDF]/85 mt-2 line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-[#D5ECDF]/15 mx-6 mt-4 flex items-center justify-between text-xs text-[#E9D49B]">
                    <span>{project.location}</span>
                    <Link
                      href="/portfolio"
                      className="font-medium underline hover:text-white flex items-center gap-1 whitespace-nowrap"
                    >
                      <span>View Scope</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 7. WHY HIRE REVA AS YOUR FURNITURE CONTRACTOR                  */}
      {/* ============================================================== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-serif uppercase tracking-[0.25em] text-[#2E6F5E] font-bold">
              Direct Workshop Advantage
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#1B4338]">
              Why Homeowners &amp; Businesses Trust REVA
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Tilt3DCard intensity={4}>
              <div className="h-full p-8 rounded-2xl bg-[#EAF5EE] border border-[#4D947E]/25 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#2E6F5E] text-[#E9D49B] flex items-center justify-center font-serif text-xl font-bold">
                  01
                </div>
                <h3 className="text-xl font-serif font-semibold text-[#1B4338]">
                  Direct Contractor Pricing
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed font-sans">
                  No showroom markups or brokerage layers. You work directly with Mr. Kishor Suthar and our workshop carpenters for honest per-sq.ft and itemized contract rates.
                </p>
              </div>
            </Tilt3DCard>

            <Tilt3DCard intensity={4}>
              <div className="h-full p-8 rounded-2xl bg-[#D5ECDF]/70 border border-[#4D947E]/30 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#2E6F5E] text-[#E9D49B] flex items-center justify-center font-serif text-xl font-bold">
                  02
                </div>
                <h3 className="text-xl font-serif font-semibold text-[#1B4338]">
                  Weatherproof &amp; BWP Materials
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed font-sans">
                  We use 100% boiling waterproof (BWP) marine ply for kitchens and wardrobes, quick-dry waterproof fabrics for terrace sofas, and genuine Blum hardware.
                </p>
              </div>
            </Tilt3DCard>

            <Tilt3DCard intensity={4}>
              <div className="h-full p-8 rounded-2xl bg-[#EAF5EE] border border-[#4D947E]/25 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#2E6F5E] text-[#E9D49B] flex items-center justify-center font-serif text-xl font-bold">
                  03
                </div>
                <h3 className="text-xl font-serif font-semibold text-[#1B4338]">
                  Single-Point Turnkey Team
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed font-sans">
                  From POP false ceilings and electrical wiring to kids beds, dressing vanities, balcony swings, and office desks—one team coordinates everything on schedule.
                </p>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 8. CUSTOM DRAWING & CONTRACT ESTIMATE CTA                      */}
      {/* ============================================================== */}
      <section className="py-16 bg-gradient-to-r from-[#2E6F5E] via-[#3E8470] to-[#569B84] text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6 relative z-10">
          <RevaLogo variant="compact" theme="gold-on-dark" />
          <h2 className="text-3xl sm:text-4xl font-serif text-white">
            Planning Furniture Work for a New Home, Villa, or Office?
          </h2>
          <p className="text-[#EBF5EE] max-w-xl mx-auto text-sm leading-relaxed">
            Share your floor plan, room measurements, or reference photos on WhatsApp. Get a practical layout suggestion and transparent contract estimate directly from Mr. Kishor Suthar.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <WhatsAppButton
              label="Send Floor Plan on WhatsApp"
              className="py-3.5 px-6 font-semibold"
            />
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#E9D49B] text-[#1D4B3E] hover:bg-[#F4E7C5] px-6 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all shadow-md whitespace-nowrap"
            >
              <span>Book Free Site Visit</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 9. QUICK CONTACT / CONSULTATION REQUEST SECTION                */}
      {/* ============================================================== */}
      <section className="py-20 lg:py-24 bg-[#F6FAF7] border-t border-[#4D947E]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-serif uppercase tracking-[0.25em] text-[#2E6F5E] font-bold">
                Direct Contractor Desk
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif text-[#1B4338]">
                Book Your Free Site Visit &amp; Quote
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                Tell us which space you want to furnish—Living Room, Wardrobes &amp; Sofas, Kids Room, Dressing Area, Terrace Waterproof Lounge, Balcony Makeover, Foyer, or Office Space.
              </p>

              <div className="space-y-4 pt-2 text-sm text-gray-800">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#2E6F5E]" />
                  <div>
                    <a href="tel:+918849110111" className="hover:underline font-bold text-[#1B4338] block">
                      +91 88491 10111
                    </a>
                    <a href="tel:+919427719745" className="hover:underline text-gray-600 block">
                      +91 94277 19745
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#2E6F5E] shrink-0 mt-0.5" />
                  <p className="text-xs text-gray-600">
                    Plot No. 108, 1st Floor, Sector 5, Gandhidham, Kutch, Gujarat - 370201
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-2xl shadow-xl border border-[#4D947E]/25">
              {formSubmitted ? (
                <div className="p-8 text-center space-y-3 bg-[#EAF5EE] rounded-xl border border-[#4D947E]/40 animate-fadeIn">
                  <CheckCircle2 className="w-12 h-12 text-[#2E6F5E] mx-auto" />
                  <h3 className="text-xl font-serif text-[#1B4338] font-semibold">
                    Thank You for Your Contract Enquiry
                  </h3>
                  <p className="text-sm text-gray-700">
                    Your details have been saved. Mr. Kishor Suthar will reach out shortly to schedule your site visit.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <h3 className="font-serif text-2xl text-[#1B4338] font-medium">
                    Request a Contract Estimate
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase text-gray-600 mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Ramesh Patel"
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:border-[#2E6F5E] text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase text-gray-600 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98250 XXXXX"
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:border-[#2E6F5E] text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase text-gray-600 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@example.com"
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:border-[#2E6F5E] text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase text-gray-600 mb-1">
                        Interested Service
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:border-[#2E6F5E] text-sm bg-white"
                      >
                        <option value="Complete Home / Villa Furniture Contract">Complete Home / Villa Contract</option>
                        <option value="Wardrobe & Sofa Work">Wardrobe &amp; Sofa Work</option>
                        <option value="Living Room Furniture">Living Room Furniture</option>
                        <option value="Kids Furniture">Kids Furniture</option>
                        <option value="Dressing Area & Vanity">Dressing Area &amp; Vanity</option>
                        <option value="Terrace Waterproof Sofas">Terrace Waterproof Sofas</option>
                        <option value="Balcony Area Makeover">Balcony Area Makeover</option>
                        <option value="Foyer Area & Entrance">Foyer Area &amp; Entrance</option>
                        <option value="Office Furniture Spaces">Office Furniture Spaces</option>
                        <option value="POP, Electrical & Curtains">POP, Electrical &amp; Curtains</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-gray-600 mb-1">
                      Property Type &amp; Requirements
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="e.g. 3BHK flat wardrobe & living room work, villa terrace waterproof sofa, or office workstations..."
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:border-[#2E6F5E] text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-gradient-to-r from-[#2E6F5E] to-[#468C77] hover:from-[#215447] hover:to-[#2E6F5E] text-[#E9D49B] font-bold uppercase tracking-widest text-xs rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Contract Enquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
