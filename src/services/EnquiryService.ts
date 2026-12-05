import { Enquiry } from '@/types';
import { INITIAL_ENQUIRIES } from '@/data/seedData';
import { getFromLocalStorage, saveToLocalStorage, STORAGE_KEYS } from './storage/localStorage';

export class EnquiryService {
  static getAll(): Enquiry[] {
    const enquiries = getFromLocalStorage<Enquiry[]>(STORAGE_KEYS.ENQUIRIES, []);
    if (!enquiries || enquiries.length === 0) {
      saveToLocalStorage(STORAGE_KEYS.ENQUIRIES, INITIAL_ENQUIRIES);
      return INITIAL_ENQUIRIES;
    }
    return enquiries;
  }

  static create(enquiryData: Omit<Enquiry, 'id' | 'createdAt' | 'status'>): Enquiry {
    const enquiries = this.getAll();
    const newEnquiry: Enquiry = {
      ...enquiryData,
      id: 'enq-' + Date.now(),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    enquiries.unshift(newEnquiry);
    saveToLocalStorage(STORAGE_KEYS.ENQUIRIES, enquiries);
    return newEnquiry;
  }

  static updateStatus(id: string, status: Enquiry['status'], notes?: string): Enquiry | null {
    const enquiries = this.getAll();
    const index = enquiries.findIndex((e) => e.id === id);
    if (index === -1) return null;

    enquiries[index].status = status;
    if (notes !== undefined) {
      enquiries[index].notes = notes;
    }

    saveToLocalStorage(STORAGE_KEYS.ENQUIRIES, enquiries);
    return enquiries[index];
  }

  static delete(id: string): boolean {
    const enquiries = this.getAll();
    const filtered = enquiries.filter((e) => e.id !== id);
    if (filtered.length === enquiries.length) return false;
    saveToLocalStorage(STORAGE_KEYS.ENQUIRIES, filtered);
    return true;
  }

  static resetToDefault(): Enquiry[] {
    saveToLocalStorage(STORAGE_KEYS.ENQUIRIES, INITIAL_ENQUIRIES);
    return INITIAL_ENQUIRIES;
  }
}
