'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  MapPin,
  Calendar,
  Clock,
  ArrowRight,
  X,
  Sliders,
  CheckCircle2,
} from 'lucide-react';
import { useData } from '@/context/DataContext';
import { Project, ProjectCategory } from '@/types';
import { WhatsAppButton } from '@/components/common/WhatsAppButton';

const PROJECT_CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Villa & Bungalow Contracts',
  'Full Home Interiors',
  'Living Room',
  'Dressing Area',
  'Terrace & Balcony',
  'Kids Room',
  'Office Interiors',
  'Modular Kitchen',
  'Bedroom',
  'Foyer & Entrance',
  'Commercial Interiors',
  'Custom Furniture',
];

export default function PortfolioPage() {
  const { projects } = useData();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [beforeAfterPos, setBeforeAfterPos] = useState<number>(50);

  const filteredProjects = projects
    .filter((p) => p.isPublished)
    .filter((p) => (selectedCategory === 'All' ? true : p.category === selectedCategory));

  return (
    <div className="bg-[#F6FAF7] min-h-screen py-12">
      {/* Editorial Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-gradient-to-r from-[#EAF5EE] to-[#D5ECDF] rounded-2xl p-8 sm:p-10 border border-[#4D947E]/25">
          <div className="inline-flex items-center gap-2 text-xs font-serif uppercase tracking-[0.25em] text-[#2E6F5E] font-bold mb-2">
            <span>Turnkey Contract Showcase</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif text-[#1B4338] font-medium tracking-tight">
            Homes, Villas, Offices &amp; Outdoor Makeovers
          </h1>
          <p className="mt-3 text-[#2D5E4F] max-w-2xl font-sans text-sm sm:text-base leading-relaxed">
            Explore our representative turnkey project concepts across living rooms, dressing suites, kids rooms, terrace waterproof lounges, balconies, and executive offices.
          </p>
        </div>

        {/* Category Pills — Horizontal scroll on Phone, wrapped on Tablet/PC */}
        <div className="mt-8 flex sm:flex-wrap items-center gap-2 overflow-x-auto sm:overflow-visible pb-2">
          {PROJECT_CATEGORIES.map((cat) => {
            const count =
              cat === 'All'
                ? projects.filter((p) => p.isPublished).length
                : projects.filter((p) => p.isPublished && p.category === cat).length;
            if (count === 0 && cat !== 'All' && selectedCategory !== cat) return null;

            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#2E6F5E] text-[#E9D49B] shadow-md'
                    : 'bg-white text-gray-700 hover:bg-[#EAF5EE] border border-[#4D947E]/25'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Projects Showcase Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          {filteredProjects.map((project, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={project.id}
                className="bg-white rounded-2xl overflow-hidden border border-[#4D947E]/20 shadow-sm hover:shadow-luxury transition-all duration-500 grid grid-cols-1 lg:grid-cols-12"
              >
                <div
                  className={`lg:col-span-7 relative aspect-[16/10] lg:aspect-auto min-h-[220px] sm:min-h-[300px] lg:min-h-[360px] cursor-pointer overflow-hidden ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                  onClick={() => setSelectedProject(project)}
                >
                  <Image
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40" />
                  <div className="absolute top-4 left-4 bg-[#2E6F5E] text-[#E9D49B] text-xs font-semibold px-3 py-1 rounded shadow-md">
                    {project.category}
                  </div>
                  {project.beforeAfter && project.beforeAfter.length > 0 && (
                    <div className="absolute bottom-4 left-4 bg-black/75 backdrop-blur-md text-[#E9D49B] text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-[#E9D49B]/30">
                      <Sliders className="w-3.5 h-3.5" />
                      <span>Interactive Before &amp; After Available</span>
                    </div>
                  )}
                </div>

                <div
                  className={`lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between space-y-6 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1 text-[#2E6F5E] font-semibold">
                        <MapPin className="w-3.5 h-3.5" />
                        {project.location}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {project.year}
                      </span>
                      {project.completionTime && (
                        <>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {project.completionTime}
                          </span>
                        </>
                      )}
                    </div>

                    <h2
                      onClick={() => setSelectedProject(project)}
                      className="text-2xl sm:text-3xl font-serif font-bold text-[#1B4338] hover:text-[#2E6F5E] transition-colors cursor-pointer leading-tight"
                    >
                      {project.title}
                    </h2>

                    <p className="text-sm text-gray-600 leading-relaxed font-sans">
                      {project.description}
                    </p>

                    {project.scopeOfWork && project.scopeOfWork.length > 0 && (
                      <div className="pt-4 border-t border-gray-100">
                        <span className="text-xs uppercase tracking-wider text-gray-500 font-semibold block mb-2.5">
                          Contract Scope Covered:
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {project.scopeOfWork.map((scope, sIdx) => (
                            <div key={sIdx} className="flex items-center gap-2 text-xs text-gray-700">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#4D947E] shrink-0" />
                              <span className="truncate">{scope}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="pt-6 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2E6F5E] hover:underline"
                    >
                      <span>View Gallery ({project.images.length} Photos)</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <WhatsAppButton
                      label="Quote Similar Work"
                      productName={`Contract Reference: ${project.title}`}
                      className="py-2 px-3 text-xs"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative p-6 sm:p-10 space-y-8">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-20 p-2 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-700"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="border-b border-gray-200 pb-6 pr-12">
              <span className="bg-[#2E6F5E] text-[#E9D49B] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded inline-block mb-3">
                {selectedProject.category}
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1B4338]">
                {selectedProject.title}
              </h2>
              <div className="flex flex-wrap items-center gap-6 mt-3 text-sm text-gray-500">
                <span className="flex items-center gap-1.5 font-medium text-gray-700">
                  <MapPin className="w-4 h-4 text-[#2E6F5E]" />
                  {selectedProject.location}
                </span>
                <span>•</span>
                <span>Timeline: {selectedProject.completionTime || selectedProject.year}</span>
                {selectedProject.clientType && (
                  <>
                    <span>•</span>
                    <span>Type: {selectedProject.clientType}</span>
                  </>
                )}
              </div>
            </div>

            {selectedProject.beforeAfter && selectedProject.beforeAfter.length > 0 && (
              <div className="space-y-3 bg-[#F6FAF7] p-6 rounded-xl border border-[#4D947E]/25">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider text-[#2E6F5E] font-bold">
                    Interactive Before &amp; After Comparison
                  </span>
                  <span className="text-xs text-gray-500">Drag slider to compare</span>
                </div>

                <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden select-none shadow-lg">
                  <Image
                    src={selectedProject.beforeAfter[0].after}
                    alt="After Transformation"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-[#2E6F5E] text-[#E9D49B] text-xs font-bold px-3 py-1 rounded shadow">
                    AFTER
                  </div>

                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - beforeAfterPos}% 0 0)` }}
                  >
                    <Image
                      src={selectedProject.beforeAfter[0].before}
                      alt="Before Transformation"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-black/80 text-white text-xs font-bold px-3 py-1 rounded shadow">
                      BEFORE
                    </div>
                  </div>

                  <div
                    className="absolute top-0 bottom-0 w-1 bg-[#E9D49B] cursor-ew-resize flex items-center justify-center shadow-2xl"
                    style={{ left: `${beforeAfterPos}%` }}
                  >
                    <div className="w-8 h-8 rounded-full bg-[#2E6F5E] border-2 border-[#E9D49B] text-[#E9D49B] flex items-center justify-center shadow-lg text-xs font-bold">
                      ↔
                    </div>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={beforeAfterPos}
                    onChange={(e) => setBeforeAfterPos(Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                  />
                </div>

                {selectedProject.beforeAfter[0].caption && (
                  <p className="text-xs text-gray-600 italic text-center pt-1">
                    {selectedProject.beforeAfter[0].caption}
                  </p>
                )}
              </div>
            )}

            <div className="space-y-4">
              <h3 className="text-xl font-serif font-bold text-[#1B4338]">Project Gallery</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectedProject.images.map((img, i) => (
                  <div key={i} className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-sm">
                    <Image src={img} alt={`Gallery ${i}`} fill className="object-cover" />
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-xl bg-gradient-to-r from-[#2E6F5E] to-[#468C77] text-white flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h4 className="text-lg font-serif text-white font-medium">
                  Want Similar Work for Your Home, Villa, or Office?
                </h4>
                <p className="text-xs text-[#EBF5EE] mt-1">
                  Message Mr. Kishor Suthar to arrange a free site visit and turnkey estimate.
                </p>
              </div>

              <WhatsAppButton
                productName={selectedProject.title}
                label="Get Contract Quote"
                className="py-3 px-6 text-xs uppercase tracking-wider shrink-0"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
