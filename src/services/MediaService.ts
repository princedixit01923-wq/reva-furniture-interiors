import { MediaItem } from '@/types';
import { indexedDbService } from './storage/indexedDb';

export class MediaService {
  static async getAll(): Promise<MediaItem[]> {
    return indexedDbService.getAll();
  }

  static async upload(file: File): Promise<MediaItem> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const dataUrl = reader.result as string;
          const item = await indexedDbService.save(file.name, dataUrl, file.size, file.type);
          resolve(item);
        } catch (err) {
          reject(err);
        }
      };
      reader.onerror = (err) => reject(err);
      reader.readAsDataURL(file);
    });
  }

  static async delete(id: string): Promise<boolean> {
    return indexedDbService.delete(id);
  }

  static async clearAll(): Promise<boolean> {
    return indexedDbService.clear();
  }
}
