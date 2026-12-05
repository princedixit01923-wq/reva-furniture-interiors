import { WebsiteSettings } from '@/types';
import { INITIAL_WEBSITE_SETTINGS } from '@/data/seedData';
import { getFromLocalStorage, saveToLocalStorage, STORAGE_KEYS } from './storage/localStorage';

export class WebsiteSettingsService {
  static getSettings(): WebsiteSettings {
    const settings = getFromLocalStorage<WebsiteSettings>(STORAGE_KEYS.SETTINGS, INITIAL_WEBSITE_SETTINGS);
    if (!settings || !settings.heroHeading) {
      saveToLocalStorage(STORAGE_KEYS.SETTINGS, INITIAL_WEBSITE_SETTINGS);
      return INITIAL_WEBSITE_SETTINGS;
    }
    return settings;
  }

  static updateSettings(updates: Partial<WebsiteSettings>): WebsiteSettings {
    const current = this.getSettings();
    const updated: WebsiteSettings = {
      ...current,
      ...updates,
    };
    saveToLocalStorage(STORAGE_KEYS.SETTINGS, updated);
    return updated;
  }

  static resetToDefault(): WebsiteSettings {
    saveToLocalStorage(STORAGE_KEYS.SETTINGS, INITIAL_WEBSITE_SETTINGS);
    return INITIAL_WEBSITE_SETTINGS;
  }
}
