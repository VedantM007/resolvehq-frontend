import { Component, inject } from '@angular/core';
import { AuthState } from '../../../../core/auth/auth-state';

@Component({
  imports: [],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  private readonly authState = inject(AuthState);

  logout(): void {
    this.authState.logout();
  }
}
