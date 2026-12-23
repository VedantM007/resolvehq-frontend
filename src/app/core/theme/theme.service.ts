import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

export type AppTheme = 'light' | 'dark';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly storageKey = 'resolvehq-theme';

  private readonly themeState = signal<AppTheme>(this.readInitialTheme());
  readonly theme = this.themeState.asReadonly();

  constructor() {
    this.applyTheme(this.themeState());
  }

  toggleTheme(): void {
    const nextTheme: AppTheme =
      this.themeState() === 'light' ? 'dark' : 'light';

    this.themeState.set(nextTheme);
    this.applyTheme(nextTheme);

    try {
      localStorage.setItem(this.storageKey, nextTheme);
    } catch {
      // Theme remains usable for the current session.
    }
  }

  private readInitialTheme(): AppTheme {
    try {
      const savedTheme = localStorage.getItem(this.storageKey);

      if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
      }
    } catch {
      // Fall back to light theme when storage is unavailable.
    }

    return 'light';
  }

  private applyTheme(theme: AppTheme): void {
    this.document.documentElement.setAttribute('data-theme', theme);
  }
}
