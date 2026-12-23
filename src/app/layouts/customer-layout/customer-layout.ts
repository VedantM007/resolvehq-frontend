import { Component, computed, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthState } from '../../core/auth/auth-state';
import { ThemeService } from '../../core/theme/theme.service';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatIconModule],
  standalone: true,
  selector: 'app-customer-layout',
  styleUrl: './customer-layout.scss',
  templateUrl: './customer-layout.html',
})
export class CustomerLayout {
  private readonly themeService = inject(ThemeService);
  private readonly authState = inject(AuthState);

  readonly isSidebarCollapsed = signal(false);
  readonly isSidebarOpen = signal(false);
  readonly isDarkTheme = computed(() => this.themeService.theme() === 'dark');
  readonly currentUser = this.authState.currentUser;

  readonly userDisplayName = computed(() => {
    const user = this.currentUser();
    if (!user) {
      return 'Customer';
    }
    return `${user.firstName} ${user.lastName}`.trim() || user.email;
  });

  readonly userInitials = computed(() => {
    const user = this.currentUser();
    if (!user) {
      return 'C';
    }
    const first = user.firstName?.charAt(0) ?? '';
    const last = user.lastName?.charAt(0) ?? '';
    return (first + last).toUpperCase() || user.email.charAt(0).toUpperCase();
  });

  toggleSidebar(): void {
    this.isSidebarOpen.update((open) => !open);
  }

  toggleSidebarCollapse(): void {
    this.isSidebarCollapsed.update((collapsed) => !collapsed);
  }

  closeSidebar(): void {
    this.isSidebarOpen.set(false);
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }
}
