'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Package,
  Plus,
  Search,
  Edit,
  Trash2,
  Check,
  X,
  Upload,
  Eye,
  Star,
  Layers,
  ArrowUpDown,
  Sparkles,
} from 'lucide-react';
import { useData } from '@/context/DataContext';
import { Product, ProductCategory } from '@/types';

const CATEGORIES: ProductCategory[] = [
  'Wardrobe & Sofa',
  'Living Room',
  'Kids Furniture',
  'Dressing Areas',
  'Terrace & Waterproof Sofas',
  'Balcony Makeover',
  'Foyer Area',
  'Office Furniture',
  'Sofas',
  'Beds',
  'Wardrobes',
  'Dining Tables',
  'Chairs',
  'TV Units',
  'Cabinets',
  'Custom Furniture',
  'Other Furniture',
];

export default function AdminProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct, uploadMedia } = useData();

  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    category: 'Sofas' as ProductCategory,
    description: '',
    price: 0,
    priceOnRequest: false,
    stockQuantity: 1,
    isAvailable: true,
    isFeatured: false,
    isPublished: true,
    images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80'],
    dimensions: '',
    materials: '',
    finish: '',
    warranty: '5 Years Warranty',
  });

  const [imageUrlInput, setImageUrlInput] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  // Filtered
  const filteredProducts = products.filter((p) => {
    if (selectedCat !== 'All' && p.category !== selectedCat) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
    }
    return true;
  });

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      category: 'Sofas',
      description: '',
      price: 45000,
      priceOnRequest: false,
      stockQuantity: 2,
      isAvailable: true,
      isFeatured: false,
      isPublished: true,
      images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80'],
      dimensions: '220cm W x 95cm D x 85cm H',
      materials: 'Solid Teak Wood, High Density HR Foam, European Velvet',
      finish: 'Deep Emerald Velvet & Champagne Brass Base',
      warranty: '5 Years Frame Warranty',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (p: Product) => {
    setEditingProduct(p);
    setFormData({
      name: p.name,
      category: p.category,
      description: p.description,
      price: p.price,
      priceOnRequest: p.priceOnRequest,
      stockQuantity: p.stockQuantity,
      isAvailable: p.isAvailable,
      isFeatured: p.isFeatured,
      isPublished: p.isPublished,
      images: p.images.length > 0 ? [...p.images] : ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80'],
      dimensions: p.dimensions || '',
      materials: p.materials || '',
      finish: p.finish || '',
      warranty: p.warranty || '',
    });
    setIsModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        ...formData,
      });
    } else {
      addProduct({
        ...formData,
      });
    }

    setIsModalOpen(false);
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"? This action cannot be undone.`)) {
      deleteProduct(id);
    }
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
      console.error('Failed to upload image:', err);
    } finally {
      setIsUploading(false);
    }
  };

  const handleAddUrlImage = () => {
    if (!imageUrlInput.trim()) return;
    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, imageUrlInput.trim()],
    }));
    setImageUrlInput('');
  };

  const handleRemoveImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, idx) => idx !== index),
    }));
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-serif font-bold text-[#2E6F5E]">
            Product Management
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Create, edit, change pricing, and manage inventory stock in real-time.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 bg-[#2E6F5E] hover:bg-[#235749] text-[#E9D49B] px-5 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all shadow"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Furniture Piece</span>
        </button>
      </div>

      {/* Filter & Search */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search product name or specs..."
            className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#2E6F5E]"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs text-gray-500">Category:</span>
          <select
            value={selectedCat}
            onChange={(e) => setSelectedCat(e.target.value)}
            className="px-3 py-2 rounded-lg border border-gray-300 text-xs bg-white focus:outline-none focus:border-[#2E6F5E]"
          >
            <option value="All">All Categories ({products.length})</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Product Table */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F5] border-b border-gray-200 text-gray-600 font-serif uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Photo</th>
                <th className="py-3.5 px-4">Product Name & Category</th>
                <th className="py-3.5 px-4">Price</th>
                <th className="py-3.5 px-4">Stock</th>
                <th className="py-3.5 px-4">Featured</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredProducts.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50/80 transition-colors">
                  <td className="py-3 px-4">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                      <Image
                        src={p.images[0] || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=400&q=80'}
                        alt={p.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </td>

                  <td className="py-3 px-4">
                    <div className="font-semibold text-gray-900 text-sm">{p.name}</div>
                    <div className="text-gray-500 text-[11px] flex items-center gap-2 mt-0.5">
                      <span className="bg-gray-100 px-2 py-0.5 rounded text-gray-700 font-medium">
                        {p.category}
                      </span>
                      <span>{p.images.length} Photos</span>
                    </div>
                  </td>

                  <td className="py-3 px-4 font-serif font-bold text-gray-900 text-sm">
                    {p.priceOnRequest ? (
                      <span className="text-amber-700 text-xs font-sans font-semibold">
                        On Request
                      </span>
                    ) : (
                      `₹${p.price.toLocaleString('en-IN')}`
                    )}
                  </td>

                  <td className="py-3 px-4">
                    <button
                      onClick={() =>
                        updateProduct(p.id, {
                          isAvailable: !p.isAvailable,
                          stockQuantity: p.isAvailable ? 0 : 3,
                        })
                      }
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        p.isAvailable && p.stockQuantity > 0
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {p.isAvailable && p.stockQuantity > 0 ? `${p.stockQuantity} in stock` : 'Out of Stock'}
                    </button>
                  </td>

                  <td className="py-3 px-4">
                    <button
                      onClick={() => updateProduct(p.id, { isFeatured: !p.isFeatured })}
                      className={`p-1.5 rounded hover:bg-gray-100 ${
                        p.isFeatured ? 'text-amber-500' : 'text-gray-300'
                      }`}
                      title="Toggle Featured"
                    >
                      <Star className="w-4 h-4 fill-current" />
                    </button>
                  </td>

                  <td className="py-3 px-4">
                    <button
                      onClick={() => updateProduct(p.id, { isPublished: !p.isPublished })}
                      className={`px-2.5 py-1 rounded text-[10px] font-semibold uppercase tracking-wider ${
                        p.isPublished
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {p.isPublished ? 'Published' : 'Draft'}
                    </button>
                  </td>

                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleOpenEdit(p)}
                        className="p-1.5 text-gray-600 hover:text-[#2E6F5E] hover:bg-gray-100 rounded"
                        title="Edit Product"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(p.id, p.name)}
                        className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded"
                        title="Delete Product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ============================================================== */}
      {/* ADD / EDIT PRODUCT MODAL                                       */}
      {/* ============================================================== */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-gray-200 p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
              <h2 className="text-xl font-serif font-bold text-[#2E6F5E]">
                {editingProduct ? 'Edit Furniture Piece' : 'Add New Furniture Product'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-gray-400 hover:text-gray-600 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-5">
              {/* Name & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                    Product Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Aurelia Velvet Sectional Sofa"
                    className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#2E6F5E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as ProductCategory })}
                    className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-sm bg-white focus:outline-none focus:border-[#2E6F5E]"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                  Product Description *
                </label>
                <textarea
                  rows={3}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe craftsmanship, foam density, upholstery texture, frame durability..."
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#2E6F5E]"
                />
              </div>

              {/* Pricing & Stock */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-[#FAF8F5] rounded-xl border border-gray-200">
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                    Price (₹ INR)
                  </label>
                  <input
                    type="number"
                    value={formData.price}
                    disabled={formData.priceOnRequest}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#2E6F5E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                    Stock Quantity
                  </label>
                  <input
                    type="number"
                    value={formData.stockQuantity}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        stockQuantity: Number(e.target.value),
                        isAvailable: Number(e.target.value) > 0,
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#2E6F5E]"
                  />
                </div>

                <div className="flex flex-col justify-center space-y-2 pt-2">
                  <label className="flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.priceOnRequest}
                      onChange={(e) => setFormData({ ...formData, priceOnRequest: e.target.checked })}
                      className="rounded text-[#2E6F5E] h-4 w-4"
                    />
                    <span>Price on Request</span>
                  </label>

                  <label className="flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.isFeatured}
                      onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                      className="rounded text-[#2E6F5E] h-4 w-4"
                    />
                    <span>Featured on Homepage</span>
                  </label>
                </div>
              </div>

              {/* Specifications: Dimensions, Materials, Finish, Warranty */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                    Dimensions
                  </label>
                  <input
                    type="text"
                    value={formData.dimensions}
                    onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
                    placeholder="e.g. 240cm W x 95cm D x 85cm H"
                    className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#2E6F5E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                    Materials
                  </label>
                  <input
                    type="text"
                    value={formData.materials}
                    onChange={(e) => setFormData({ ...formData, materials: e.target.value })}
                    placeholder="e.g. Seasoned Teak Wood, High Density HR Foam"
                    className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#2E6F5E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                    Finish / Fabric
                  </label>
                  <input
                    type="text"
                    value={formData.finish}
                    onChange={(e) => setFormData({ ...formData, finish: e.target.value })}
                    placeholder="e.g. Deep Emerald Velvet & Champagne Brass"
                    className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#2E6F5E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                    Warranty
                  </label>
                  <input
                    type="text"
                    value={formData.warranty}
                    onChange={(e) => setFormData({ ...formData, warranty: e.target.value })}
                    placeholder="e.g. 5 Years Structural Frame Warranty"
                    className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#2E6F5E]"
                  />
                </div>
              </div>

              {/* Image Upload & Management (IndexedDB) */}
              <div className="space-y-3 p-4 bg-gray-50 rounded-xl border border-gray-200">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-semibold uppercase text-gray-700">
                    Product Photographs ({formData.images.length})
                  </label>
                  <span className="text-[11px] text-gray-400">Stored locally in IndexedDB</span>
                </div>

                {/* File Upload Button */}
                <div className="flex flex-wrap items-center gap-3">
                  <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-[#2E6F5E] hover:bg-[#235749] text-[#E9D49B] text-xs font-semibold uppercase tracking-wider rounded-lg shadow-sm">
                    <Upload className="w-4 h-4" />
                    <span>{isUploading ? 'Saving to IndexedDB...' : 'Upload Image from Computer'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>

                  <div className="flex-1 flex gap-2 min-w-[240px]">
                    <input
                      type="text"
                      value={imageUrlInput}
                      onChange={(e) => setImageUrlInput(e.target.value)}
                      placeholder="Or paste web image URL..."
                      className="flex-1 px-3 py-1.5 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#2E6F5E]"
                    />
                    <button
                      type="button"
                      onClick={handleAddUrlImage}
                      className="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs font-semibold rounded-lg"
                    >
                      Add URL
                    </button>
                  </div>
                </div>

                {/* Thumbnails list */}
                <div className="flex flex-wrap gap-3 pt-2">
                  {formData.images.map((img, idx) => (
                    <div
                      key={idx}
                      className="relative w-20 h-20 rounded-lg overflow-hidden border-2 border-gray-300 shadow-sm group"
                    >
                      <Image src={img} alt="Product upload" fill className="object-cover" />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(idx)}
                        className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 opacity-80 hover:opacity-100 shadow"
                        title="Remove photo"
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
                  {editingProduct ? 'Save Changes' : 'Publish Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
