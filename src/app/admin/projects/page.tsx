'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  FolderKanban,
  Plus,
  Edit,
  Trash2,
  X,
  Upload,
  Eye,
  Sliders,
  CheckCircle2,
} from 'lucide-react';
import { useData } from '@/context/DataContext';
import { Project, ProjectCategory } from '@/types';

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Villa & Bungalow Contracts',
  'Full Home Interiors',
  'Living Room',
  'Bedroom',
  'Kids Room',
  'Dressing Area',
  'Terrace & Balcony',
  'Foyer & Entrance',
  'Modular Kitchen',
  'Office Interiors',
  'Commercial Interiors',
  'Custom Furniture',
];

export default function AdminProjectsPage() {
  const { projects, addProject, updateProject, deleteProject, uploadMedia } = useData();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  const [formData, setFormData] = useState<{
    title: string;
    category: ProjectCategory;
    description: string;
    location: string;
    year: string;
    coverImage: string;
    images: string[];
    scopeOfWork: string[];
    isPublished: boolean;
    isFeatured: boolean;
    completionTime: string;
    clientType: string;
    beforeAfter: { before: string; after: string; caption?: string }[];
  }>({
    title: '',
    category: 'Full Home Interiors',
    description: '',
    location: 'Gandhidham, Gujarat',
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    images: ['https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80'],
    scopeOfWork: ['Turnkey Execution', 'POP False Ceiling', 'Electrical & Ambient Lighting', 'Bespoke Sofas'],
    isPublished: true,
    isFeatured: true,
    completionTime: '12 Weeks',
    clientType: 'Residential',
    beforeAfter: [
      {
        before: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
        after: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
        caption: 'Living Salon Transformation',
      },
    ],
  });

  const [scopeInput, setScopeInput] = useState('');
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const handleOpenAdd = () => {
    setEditingProject(null);
    setFormData({
      title: '',
      category: 'Full Home Interiors',
      description: '',
      location: 'Gandhidham, Gujarat',
      year: '2024',
      coverImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      images: ['https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80'],
      scopeOfWork: ['Turnkey Execution', 'POP Ceiling', 'Custom Furniture'],
      isPublished: true,
      isFeatured: true,
      completionTime: '10 Weeks',
      clientType: 'Residential Bungalow',
      beforeAfter: [],
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (p: Project) => {
    setEditingProject(p);
    setFormData({
      title: p.title,
      category: p.category,
      description: p.description,
      location: p.location,
      year: p.year,
      coverImage: p.coverImage,
      images: [...p.images],
      scopeOfWork: p.scopeOfWork ? [...p.scopeOfWork] : [],
      isPublished: p.isPublished,
      isFeatured: p.isFeatured,
      completionTime: p.completionTime || '8 Weeks',
      clientType: p.clientType || 'Residential',
      beforeAfter: p.beforeAfter ? [...p.beforeAfter] : [],
    });
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;

    if (editingProject) {
      updateProject(editingProject.id, formData);
    } else {
      addProject(formData);
    }

    setIsModalOpen(false);
  };

  const handleDelete = (id: string, title: string) => {
    if (window.confirm(`Delete project "${title}"?`)) {
      deleteProject(id);
    }
  };

  const handleAddScope = () => {
    if (!scopeInput.trim()) return;
    setFormData((prev) => ({
      ...prev,
      scopeOfWork: [...prev.scopeOfWork, scopeInput.trim()],
    }));
    setScopeInput('');
  };

  const handleRemoveScope = (idx: number) => {
    setFormData((prev) => ({
      ...prev,
      scopeOfWork: prev.scopeOfWork.filter((_, i) => i !== idx),
    }));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setIsUploading(true);

    try {
      for (let i = 0; i < files.length; i++) {
        const item = await uploadMedia(files[i]);
        setFormData((prev) => ({
          ...prev,
          images: [...prev.images, item.dataUrl],
        }));
      }
    } catch (err) {
      console.error('Error uploading project photo:', err);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-serif font-bold text-[#2E6F5E]">
            Interior Project Portfolio
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Showcase turnkey residential and commercial execution work. Changes instantly appear on public portfolio.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 bg-[#2E6F5E] hover:bg-[#235749] text-[#E9D49B] px-5 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all shadow"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Project Entry</span>
        </button>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-[16/10] bg-gray-100">
                <Image src={proj.coverImage} alt={proj.title} fill className="object-cover" />
                <div className="absolute top-3 left-3 bg-[#2E6F5E] text-[#E9D49B] text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded shadow">
                  {proj.category}
                </div>
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-white text-[10px] font-semibold px-2 py-0.5 rounded">
                  {proj.images.length} Photos
                </div>
              </div>

              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{proj.location}</span>
                  <span>{proj.year}</span>
                </div>

                <h3 className="font-serif font-bold text-base text-gray-900 line-clamp-1">
                  {proj.title}
                </h3>

                <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                  {proj.description}
                </p>

                <div className="flex flex-wrap gap-1 pt-1">
                  {proj.scopeOfWork?.slice(0, 3).map((s, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] bg-gray-100 text-gray-700 px-2 py-0.5 rounded"
                    >
                      {s}
                    </span>
                  ))}
                  {(proj.scopeOfWork?.length || 0) > 3 && (
                    <span className="text-[10px] text-gray-400">
                      +{(proj.scopeOfWork?.length || 0) - 3} more
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-gray-100 bg-[#FAF8F5] flex items-center justify-between">
              <button
                onClick={() => updateProject(proj.id, { isPublished: !proj.isPublished })}
                className={`text-[10px] px-2.5 py-1 rounded font-semibold uppercase tracking-wider ${
                  proj.isPublished ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-600'
                }`}
              >
                {proj.isPublished ? 'Published' : 'Draft'}
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenEdit(proj)}
                  className="p-1.5 text-gray-600 hover:text-[#2E6F5E] hover:bg-gray-200 rounded"
                  title="Edit Project"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(proj.id, proj.title)}
                  className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded"
                  title="Delete Project"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ============================================================== */}
      {/* ADD / EDIT PROJECT MODAL                                       */}
      {/* ============================================================== */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-gray-200 p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
              <h2 className="text-xl font-serif font-bold text-[#2E6F5E]">
                {editingProject ? 'Edit Project Entry' : 'Create New Portfolio Project'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-gray-400 hover:text-gray-600 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. The Courtyard Villa — Luxury Living"
                    className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#2E6F5E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value as ProjectCategory })
                    }
                    className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-sm bg-white focus:outline-none focus:border-[#2E6F5E]"
                  >
                    {PROJECT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                  Project Description *
                </label>
                <textarea
                  rows={3}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Details of architectural execution, false ceiling style, furniture and turnkey scope..."
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#2E6F5E]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="Sector 8, Gandhidham"
                    className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#2E6F5E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                    Completion Year
                  </label>
                  <input
                    type="text"
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    placeholder="2024"
                    className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#2E6F5E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={formData.completionTime}
                    onChange={(e) => setFormData({ ...formData, completionTime: e.target.value })}
                    placeholder="e.g. 14 Weeks"
                    className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#2E6F5E]"
                  />
                </div>
              </div>

              {/* Cover Image */}
              <div>
                <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                  Cover Image URL
                </label>
                <input
                  type="text"
                  required
                  value={formData.coverImage}
                  onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#2E6F5E]"
                />
              </div>

              {/* Scope of Work tags */}
              <div className="space-y-2 p-4 bg-gray-50 rounded-xl border border-gray-200">
                <label className="block text-xs font-semibold uppercase text-gray-700">
                  Turnkey Execution Scope Tags
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={scopeInput}
                    onChange={(e) => setScopeInput(e.target.value)}
                    placeholder="e.g. Architectural POP Ceiling & Cove Lighting"
                    className="flex-1 px-3 py-1.5 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#2E6F5E]"
                  />
                  <button
                    type="button"
                    onClick={handleAddScope}
                    className="px-4 py-1.5 bg-[#2E6F5E] text-[#E9D49B] text-xs font-semibold uppercase rounded-lg"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {formData.scopeOfWork.map((scope, idx) => (
                    <span
                      key={idx}
                      className="bg-white border border-gray-300 text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5"
                    >
                      <span>{scope}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveScope(idx)}
                        className="text-gray-400 hover:text-red-500"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Gallery Images */}
              <div className="space-y-3 p-4 bg-gray-50 rounded-xl border border-gray-200">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-semibold uppercase text-gray-700">
                    Gallery Photographs ({formData.images.length})
                  </label>
                  <label className="cursor-pointer inline-flex items-center gap-1.5 text-xs text-[#2E6F5E] font-semibold hover:underline">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload to IndexedDB</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  {formData.images.map((img, idx) => (
                    <div
                      key={idx}
                      className="relative w-20 h-16 rounded-lg overflow-hidden border border-gray-300"
                    >
                      <Image src={img} alt="Project photo" fill className="object-cover" />
                      <button
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            images: prev.images.filter((_, i) => i !== idx),
                          }))
                        }
                        className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-lg border border-gray-300 text-xs font-semibold text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#2E6F5E] hover:bg-[#235749] text-[#E9D49B] text-xs font-semibold uppercase tracking-wider rounded-lg shadow-md"
                >
                  {editingProject ? 'Save Changes' : 'Publish Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
