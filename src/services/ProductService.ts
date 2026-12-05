import { Product } from '@/types';
import { INITIAL_PRODUCTS } from '@/data/seedData';
import { getFromLocalStorage, saveToLocalStorage, STORAGE_KEYS } from './storage/localStorage';

export class ProductService {
  static getAll(): Product[] {
    const products = getFromLocalStorage<Product[]>(STORAGE_KEYS.PRODUCTS, []);
    if (!products || products.length === 0) {
      // Seed with initial products
      saveToLocalStorage(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
      return INITIAL_PRODUCTS;
    }
    return products;
  }

  static getPublished(): Product[] {
    return this.getAll().filter((p) => p.isPublished);
  }

  static getFeatured(): Product[] {
    return this.getPublished().filter((p) => p.isFeatured);
  }

  static getById(id: string): Product | null {
    const products = this.getAll();
    return products.find((p) => p.id === id) || null;
  }

  static getBySlug(slug: string): Product | null {
    const products = this.getAll();
    return products.find((p) => p.slug === slug) || null;
  }

  static create(productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt' | 'slug'> & { slug?: string }): Product {
    const products = this.getAll();
    const now = new Date().toISOString();
    const slug = productData.slug || productData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    
    const newProduct: Product = {
      ...productData,
      id: 'prod-' + Date.now(),
      slug,
      createdAt: now,
      updatedAt: now,
    };

    products.unshift(newProduct);
    saveToLocalStorage(STORAGE_KEYS.PRODUCTS, products);
    return newProduct;
  }

  static update(id: string, updates: Partial<Product>): Product | null {
    const products = this.getAll();
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) return null;

    const updated: Product = {
      ...products[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    products[index] = updated;
    saveToLocalStorage(STORAGE_KEYS.PRODUCTS, products);
    return updated;
  }

  static delete(id: string): boolean {
    const products = this.getAll();
    const filtered = products.filter((p) => p.id !== id);
    if (filtered.length === products.length) return false;
    saveToLocalStorage(STORAGE_KEYS.PRODUCTS, filtered);
    return true;
  }

  static resetToDefault(): Product[] {
    saveToLocalStorage(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
    return INITIAL_PRODUCTS;
  }
}
