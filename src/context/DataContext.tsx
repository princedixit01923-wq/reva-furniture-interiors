'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { Product, Project, Enquiry, WebsiteSettings, MediaItem } from '@/types';
import { ProductService } from '@/services/ProductService';
import { ProjectService } from '@/services/ProjectService';
import { EnquiryService } from '@/services/EnquiryService';
import { WebsiteSettingsService } from '@/services/WebsiteSettingsService';
import { MediaService } from '@/services/MediaService';
import { REVA_DATA_CHANGED_EVENT } from '@/services/storage/localStorage';

interface DataContextType {
  products: Product[];
  projects: Project[];
  enquiries: Enquiry[];
  settings: WebsiteSettings;
  mediaItems: MediaItem[];
  isLoading: boolean;
  
  // Product actions
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt' | 'slug'>) => Product;
  updateProduct: (id: string, updates: Partial<Product>) => Product | null;
  deleteProduct: (id: string) => boolean;
  
  // Project actions
  addProject: (project: Omit<Project, 'id' | 'createdAt' | 'updatedAt' | 'slug'>) => Project;
  updateProject: (id: string, updates: Partial<Project>) => Project | null;
  deleteProject: (id: string) => boolean;
  
  // Enquiry actions
  addEnquiry: (enquiry: Omit<Enquiry, 'id' | 'createdAt' | 'status'>) => Enquiry;
  updateEnquiryStatus: (id: string, status: Enquiry['status'], notes?: string) => Enquiry | null;
  deleteEnquiry: (id: string) => boolean;
  
  // Settings actions
  updateSettings: (updates: Partial<WebsiteSettings>) => WebsiteSettings;
  
  // Media actions
  uploadMedia: (file: File) => Promise<MediaItem>;
  deleteMedia: (id: string) => Promise<boolean>;
  refreshMedia: () => Promise<void>;
  
  // Reset demo
  resetAllDataToDemo: () => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [settings, setSettings] = useState<WebsiteSettings>(WebsiteSettingsService.getSettings());
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const reloadData = useCallback(() => {
    if (typeof window === 'undefined') return;
    setProducts(ProductService.getAll());
    setProjects(ProjectService.getAll());
    setEnquiries(EnquiryService.getAll());
    setSettings(WebsiteSettingsService.getSettings());
  }, []);

  const refreshMedia = useCallback(async () => {
    try {
      const items = await MediaService.getAll();
      setMediaItems(items);
    } catch (e) {
      console.error('Failed to load media items from IndexedDB:', e);
    }
  }, []);

  useEffect(() => {
    reloadData();
    refreshMedia();
    setIsLoading(false);

    // Listen to cross-component changes within the tab
    const handleLocalDataChange = () => {
      reloadData();
    };

    // Listen to changes across other browser tabs
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key?.startsWith('reva_')) {
        reloadData();
      }
    };

    window.addEventListener(REVA_DATA_CHANGED_EVENT, handleLocalDataChange);
    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener(REVA_DATA_CHANGED_EVENT, handleLocalDataChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [reloadData, refreshMedia]);

  const addProduct = (productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt' | 'slug'>) => {
    const created = ProductService.create(productData);
    reloadData();
    return created;
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    const updated = ProductService.update(id, updates);
    reloadData();
    return updated;
  };

  const deleteProduct = (id: string) => {
    const res = ProductService.delete(id);
    reloadData();
    return res;
  };

  const addProject = (projectData: Omit<Project, 'id' | 'createdAt' | 'updatedAt' | 'slug'>) => {
    const created = ProjectService.create(projectData);
    reloadData();
    return created;
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    const updated = ProjectService.update(id, updates);
    reloadData();
    return updated;
  };

  const deleteProject = (id: string) => {
    const res = ProjectService.delete(id);
    reloadData();
    return res;
  };

  const addEnquiry = (enquiryData: Omit<Enquiry, 'id' | 'createdAt' | 'status'>) => {
    const created = EnquiryService.create(enquiryData);
    reloadData();
    return created;
  };

  const updateEnquiryStatus = (id: string, status: Enquiry['status'], notes?: string) => {
    const updated = EnquiryService.updateStatus(id, status, notes);
    reloadData();
    return updated;
  };

  const deleteEnquiry = (id: string) => {
    const res = EnquiryService.delete(id);
    reloadData();
    return res;
  };

  const updateSettings = (updates: Partial<WebsiteSettings>) => {
    const updated = WebsiteSettingsService.updateSettings(updates);
    reloadData();
    return updated;
  };

  const uploadMedia = async (file: File) => {
    const uploaded = await MediaService.upload(file);
    await refreshMedia();
    return uploaded;
  };

  const deleteMedia = async (id: string) => {
    const res = await MediaService.delete(id);
    await refreshMedia();
    return res;
  };

  const resetAllDataToDemo = async () => {
    ProductService.resetToDefault();
    ProjectService.resetToDefault();
    EnquiryService.resetToDefault();
    WebsiteSettingsService.resetToDefault();
    await MediaService.clearAll();
    reloadData();
    await refreshMedia();
  };

  return (
    <DataContext.Provider
      value={{
        products,
        projects,
        enquiries,
        settings,
        mediaItems,
        isLoading,
        addProduct,
        updateProduct,
        deleteProduct,
        addProject,
        updateProject,
        deleteProject,
        addEnquiry,
        updateEnquiryStatus,
        deleteEnquiry,
        updateSettings,
        uploadMedia,
        deleteMedia,
        refreshMedia,
        resetAllDataToDemo,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
