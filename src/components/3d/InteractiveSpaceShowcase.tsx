'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Sparkles, ArrowRight, Layers, ShieldCheck } from 'lucide-react';
import { WhatsAppButton } from '../common/WhatsAppButton';

interface SpaceShowcaseItem {
  id: string;
  tabLabel: string;
  title: string;
  tag: string;
  image: string;
  material: string;
  scope: string;
  link: string;
}

const SPACE_SHOWCASE_ITEMS: SpaceShowcaseItem[] = [
  {
    id: 'living',
    tabLabel: 'Living Room',
    title: 'Botanical Sage Living & TV Wall',
    tag: 'Homes & Villas',
    image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1400&q=85',
    material: 'Seasoned Teak & Sage Velvet',
    scope: 'Custom Sofa, Fluted TV Panel & POP Ceiling',
    link: '/products?cat=Living+Room',
  },
  {
    id: 'wardrobe-sofa',
    tabLabel: 'Wardrobe & Sofa',
    title: 'Integrated Wardrobe-Cum-Sofa Unit',
    tag: 'Space Smart',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85',
    material: 'BWP Marine Ply & Linen Seating',
    scope: 'Floor-to-Ceiling Wardrobe + Lounge Bay',
    link: '/products?cat=Wardrobe+%26+Sofa',
  },
  {
    id: 'terrace',
    tabLabel: 'Terrace Sofas',
    title: 'All-Weather Terrace Waterproof Lounge',
    tag: '100% Waterproof',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85',
    material: 'Powder-Coated Aluminum & Quick-Dry Fabric',
    scope: 'Rain-Proof Sofas, Decking & Pergola',
    link: '/products?cat=Terrace+%26+Waterproof+Sofas',
  },
  {
    id: 'kids-dressing',
    tabLabel: 'Kids & Dressing',
    title: 'Kids Bunk Suites & Backlit Dressing Areas',
    tag: 'Custom Carpentry',
    image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1400&q=85',
    material: 'E1 Kid-Safe Matte & Bronze Glass',
    scope: 'Bunk Beds, Study Desks & Vanity Mirrors',
    link: '/products?cat=Kids+Furniture',
  },
  {
    id: 'office',
    tabLabel: 'Office Spaces',
    title: 'Executive Desks & Office Workstations',
    tag: 'Commercial',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85',
    material: 'Scratch-Resistant Veneer & Acoustic Glass',
    scope: 'Director Cabins, Conference & Reception',
    link: '/products?cat=Office+Furniture',
  },
];

export const InteractiveSpaceShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [canHover, setCanHover] = useState(false);
  const activeItem = SPACE_SHOWCASE_ITEMS[activeIndex];

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      setCanHover(window.matchMedia('(hover: hover) and (pointer: fine)').matches);
    }
  }, []);

  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 22 });

  const rotateX = useTransform(smoothY, [0, 1], [5, -5]);
  const rotateY = useTransform(smoothX, [0, 1], [-6, 6]);
  const badgeTranslateX = useTransform(smoothX, [0, 1], [-8, 8]);
  const badgeTranslateY = useTransform(smoothY, [0, 1], [-6, 6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canHover || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div style={{ perspective: canHover ? 1300 : undefined }} className="w-full">
      <motion.div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          canHover
            ? {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
            : undefined
        }
        className="relative w-full rounded-2xl overflow-hidden bg-[#1D4B3E] border border-[#D5ECDF]/40 shadow-2xl flex flex-col will-change-transform"
      >
        {/* Top Space Switcher Tabs */}
        <div className="p-2.5 sm:p-3 bg-[#1A4237]/95 backdrop-blur-md border-b border-[#D5ECDF]/20 flex items-center gap-1.5 overflow-x-auto z-20">
          {SPACE_SHOWCASE_ITEMS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap transition-all shrink-0 ${
                  isActive
                    ? 'bg-[#E9D49B] text-[#1A4237] shadow-sm'
                    : 'text-[#D5ECDF] hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Main Stage: Image + Responsive Details Card (Stacked on Phone, Floating 3D Overlay on Tablet/PC) */}
        <div className="relative w-full flex flex-col">
          <div className="relative h-[230px] sm:h-[380px] lg:h-[430px] w-full overflow-hidden bg-[#235749]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={activeItem.image}
                  alt={activeItem.title}
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#16382E] via-[#16382E]/20 to-transparent" />
              </motion.div>
            </AnimatePresence>

            {/* Floating 3D Depth Badge (Top Left) */}
            <motion.div
              style={
                canHover
                  ? {
                      x: badgeTranslateX,
                      y: badgeTranslateY,
                      transform: 'translateZ(35px)',
                    }
                  : undefined
              }
              className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 bg-[#1A4237]/85 backdrop-blur-md border border-[#E9D49B]/40 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full flex items-center gap-2 shadow-lg"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E9D49B]" />
              <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-[#E9D49B] font-semibold">
                {activeItem.tag}
              </span>
            </motion.div>
          </div>

          {/* Content Card: Below Image on Phone (<640px), Floating 3D Overlay on Tablet & PC (>=640px) */}
          <motion.div
            style={
              canHover
                ? {
                    transform: 'translateZ(40px)',
                  }
                : undefined
            }
            className="relative sm:absolute sm:bottom-4 sm:left-4 sm:right-4 z-10 bg-[#1A4237] sm:bg-[#1A4237]/88 sm:backdrop-blur-md border-t sm:border border-[#D5ECDF]/30 sm:rounded-xl p-4 sm:p-5 text-white sm:shadow-xl"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
              <div className="space-y-1.5 min-w-0">
                <h3 className="font-serif text-base sm:text-xl font-semibold text-white leading-snug">
                  {activeItem.title}
                </h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#D5ECDF]">
                  <span className="flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#E9D49B] shrink-0" />
                    <span>{activeItem.material}</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#E9D49B] shrink-0" />
                    <span>{activeItem.scope}</span>
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0 pt-1 sm:pt-0">
                <Link
                  href={activeItem.link}
                  className="inline-flex items-center gap-1.5 bg-[#E9D49B] hover:bg-[#F4E7C5] text-[#1A4237] px-3.5 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-colors whitespace-nowrap"
                >
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <WhatsAppButton
                  productName={activeItem.title}
                  label="Quote"
                  className="py-2 px-3 text-[11px]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};
