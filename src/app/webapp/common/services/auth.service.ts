import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private storageKey = 'isLoggedIn';

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  login(username: string, password: string): boolean {

    if (username === 'OFF-IND-2026' && password === 'SecurePass!2026') {

      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem(this.storageKey, 'true');
      }

      return true;
    }

    return false;
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(this.storageKey);
    }
  }

  isLoggedIn(): boolean {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem(this.storageKey) === 'true';
    }
    return false;
  }
}