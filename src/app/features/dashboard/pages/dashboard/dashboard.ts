
import { Component, inject } from '@angular/core';
import { AuthState } from '../../../../core/auth/auth-state';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  private readonly authState = inject(AuthState);

  readonly currentUser = this.authState.currentUser;
  readonly isProfileLoading = this.authState.isProfileLoading;
  readonly profileError = this.authState.profileError;

  logout(): void {
    this.authState.logout();
  }
}