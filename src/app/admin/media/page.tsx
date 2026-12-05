'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Image as ImageIcon,
  Upload,
  Trash2,
  Copy,
  Check,
  Search,
  Eye,
  X,
  FileCheck,
} from 'lucide-react';
import { useData } from '@/context/DataContext';
import { MediaItem } from '@/types';

export default function AdminMediaPage() {
  const { mediaItems, uploadMedia, deleteMedia } = useData();

  const [search, setSearch] = useState('');
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const filteredMedia = mediaItems.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setIsUploading(true);

    try {
      for (let i = 0; i < files.length; i++) {
        await uploadMedia(files[i]);
      }
    } catch (err) {
      console.error('Failed to upload into IndexedDB:', err);
    } finally {
      setIsUploading(false);
    }
  };

  const handleCopy = (item: MediaItem) => {
    navigator.clipboard.writeText(item.dataUrl);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDelete = async (id: string, name: string) => {
    if (window.confirm(`Delete image "${name}" from IndexedDB?`)) {
      await deleteMedia(id);
      if (selectedItem?.id === id) {
        setSelectedItem(null);
      }
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2 text-xs font-serif uppercase tracking-widest text-[#2E6F5E] font-semibold mb-1">
            <ImageIcon className="w-4 h-4" />
            <span>IndexedDB High-Capacity Storage</span>
          </div>
          <h1 className="text-2xl font-serif font-bold text-[#2E6F5E]">
            Media Library & Assets
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Store high-resolution furniture photography locally without localStorage quota limits.
          </p>
        </div>

        <label className="cursor-pointer inline-flex items-center gap-2 bg-[#2E6F5E] hover:bg-[#235749] text-[#E9D49B] px-5 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all shadow">
          <Upload className="w-4 h-4" />
          <span>{isUploading ? 'Saving to IndexedDB...' : 'Upload Images'}</span>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileUpload}
            className="hidden"
          />
        </label>
      </div>

      {/* Search and Stats */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search uploaded file name..."
            className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#2E6F5E]"
          />
        </div>

        <div className="text-xs text-gray-500">
          Total Stored Images in IndexedDB: <strong className="text-gray-900">{mediaItems.length}</strong>
        </div>
      </div>

      {/* Media Gallery Grid */}
      {filteredMedia.length === 0 ? (
        <div className="bg-white rounded-2xl p-16 text-center border border-gray-200 max-w-lg mx-auto space-y-4">
          <ImageIcon className="w-12 h-12 text-gray-300 mx-auto" />
          <h3 className="text-lg font-serif text-gray-800">No images in IndexedDB yet</h3>
          <p className="text-xs text-gray-500">
            Upload custom photographs from your computer. They are stored locally in the browser’s IndexedDB and won’t get cleared on page reload.
          </p>
          <label className="cursor-pointer inline-flex items-center gap-2 bg-[#2E6F5E] text-[#E9D49B] px-4 py-2 rounded text-xs font-semibold uppercase tracking-wider">
            <Upload className="w-4 h-4" />
            <span>Select Local Images</span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filteredMedia.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all group flex flex-col justify-between"
            >
              <div
                className="relative aspect-square cursor-pointer overflow-hidden bg-gray-100"
                onClick={() => setSelectedItem(item)}
              >
                <Image src={item.dataUrl} alt={item.name} fill className="object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <span className="p-1.5 bg-white rounded-full text-gray-800 shadow">
                    <Eye className="w-4 h-4" />
                  </span>
                </div>
              </div>

              <div className="p-2.5 space-y-1">
                <p className="text-[11px] font-semibold text-gray-800 truncate" title={item.name}>
                  {item.name}
                </p>
                <p className="text-[10px] text-gray-400">
                  {formatFileSize(item.size)}
                </p>
                <div className="flex items-center justify-between pt-1 border-t border-gray-100">
                  <button
                    onClick={() => handleCopy(item)}
                    className="text-[10px] text-[#2E6F5E] hover:underline flex items-center gap-1"
                    title="Copy Data URL"
                  >
                    {copiedId === item.id ? <Check className="w-3 h-3 text-green-600" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedId === item.id ? 'Copied' : 'Copy'}</span>
                  </button>
                  <button
                    onClick={() => handleDelete(item.id, item.name)}
                    className="text-gray-400 hover:text-red-600 p-0.5"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Image Preview Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-4 relative">
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-gray-600 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif font-bold text-lg text-[#2E6F5E] truncate pr-8">
              {selectedItem.name}
            </h3>

            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-gray-100">
              <Image src={selectedItem.dataUrl} alt={selectedItem.name} fill className="object-contain" />
            </div>

            <div className="flex items-center justify-between pt-2 text-xs text-gray-500">
              <span>Size: {formatFileSize(selectedItem.size)}</span>
              <span>Uploaded: {new Date(selectedItem.uploadedAt).toLocaleString()}</span>
            </div>

            <div className="pt-2 flex gap-3">
              <button
                onClick={() => handleCopy(selectedItem)}
                className="flex-1 py-2.5 bg-[#2E6F5E] text-[#E9D49B] rounded-lg text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Copy className="w-4 h-4" />
                <span>{copiedId === selectedItem.id ? 'Copied to Clipboard!' : 'Copy Image Data URL'}</span>
              </button>
              <button
                onClick={() => handleDelete(selectedItem.id, selectedItem.name)}
                className="px-4 py-2.5 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg text-xs font-semibold"
              >
                Delete Image
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
