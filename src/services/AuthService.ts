import { AdminAuthSession } from '@/types';
import { getFromLocalStorage, saveToLocalStorage, removeFromLocalStorage, STORAGE_KEYS } from './storage/localStorage';

export class AuthService {
  private static readonly DEFAULT_CREDENTIALS = {
    username: 'admin@reva.com',
    password: 'reva@2025',
  };

  static getCredentials() {
    return {
      username: 'admin@reva.com',
      password: 'reva@2025',
      hint: 'Default presentation credentials: admin@reva.com / reva@2025',
    };
  }

  static getSession(): AdminAuthSession {
    return getFromLocalStorage<AdminAuthSession>(STORAGE_KEYS.AUTH, {
      isAuthenticated: false,
      username: '',
      loginTime: '',
    });
  }

  static login(username: string, password: string): { success: boolean; message: string } {
    // Phase 1 local presentation auth
    const isValid =
      (username.trim().toLowerCase() === this.DEFAULT_CREDENTIALS.username && password === this.DEFAULT_CREDENTIALS.password) ||
      (username.trim().toLowerCase() === 'kishor' && password === 'reva2025') ||
      (username.trim().toLowerCase() === 'admin' && password === 'admin123');

    if (isValid) {
      const session: AdminAuthSession = {
        isAuthenticated: true,
        username: username.trim(),
        loginTime: new Date().toISOString(),
      };
      saveToLocalStorage(STORAGE_KEYS.AUTH, session);
      return { success: true, message: 'Authentication successful' };
    }

    return {
      success: false,
      message: 'Invalid credentials. Please use admin@reva.com / reva@2025',
    };
  }

  static logout(): void {
    removeFromLocalStorage(STORAGE_KEYS.AUTH);
  }

  static isAuthenticated(): boolean {
    const session = this.getSession();
    return Boolean(session && session.isAuthenticated);
  }
}
