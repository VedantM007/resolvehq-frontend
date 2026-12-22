import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { AuthService } from '@auth0/auth0-angular';
import { Subscription, finalize } from 'rxjs';

import { AuthenticatedUser } from './models/authenticated-user';
import { AuthApi } from './auth-api';
import { CurrentUser } from './models/current-user.interface';

@Injectable({
  providedIn: 'root',
})
export class AuthState {
  private readonly authService = inject(AuthService);
  private readonly authApiService = inject(AuthApi);

  private currentUserRequest: Subscription | null = null;

  private readonly currentUserState = signal<CurrentUser | null>(null);
  readonly currentUser = this.currentUserState.asReadonly();

  private readonly isProfileLoadingState = signal(false);
  readonly isProfileLoading = this.isProfileLoadingState.asReadonly();

  private readonly profileErrorState = signal<string | null>(null);
  readonly profileError = this.profileErrorState.asReadonly();

  private readonly auth0User = toSignal(this.authService.user$, {
    initialValue: null,
  });

  readonly isAuthenticated = toSignal(
    this.authService.isAuthenticated$,
    { initialValue: false },
  );

  readonly isLoading = toSignal(this.authService.isLoading$, {
    initialValue: true,
  });

  readonly user = computed<AuthenticatedUser | null>(() => {
    const auth0User = this.auth0User();

    if (!auth0User?.sub) {
      return null;
    }

    return {
      auth0Id: auth0User.sub,
      name: auth0User.name,
      email: auth0User.email,
      picture: auth0User.picture,
      emailVerified: auth0User.email_verified,
    };
  });

  constructor() {
    effect((onCleanup) => {
      if (this.isLoading()) {
        return;
      }

      if (!this.isAuthenticated()) {
        this.currentUserState.set(null);
        this.profileErrorState.set(null);
        return;
      }

      this.isProfileLoadingState.set(true);
      this.profileErrorState.set(null);

      const request = this.authApiService
        .getCurrentUser()
        .pipe(
          finalize(() => {
            this.isProfileLoadingState.set(false);
          }),
        )
        .subscribe({
          next: (response) => {
            this.currentUserState.set(response.data);
          },
          error: (error) => {
            console.error('Unable to load current user profile.', error);
            this.currentUserState.set(null);
            this.profileErrorState.set(
              'Unable to load your profile. Please try again.',
            );
          },
        });

      this.currentUserRequest = request;

      onCleanup(() => {
        request.unsubscribe();

        if (this.currentUserRequest === request) {
          this.currentUserRequest = null;
        }
      });
    });
  }

  logout(): void {
    this.currentUserRequest?.unsubscribe();
    this.currentUserRequest = null;

    this.currentUserState.set(null);
    this.profileErrorState.set(null);
    this.isProfileLoadingState.set(false);

    this.authService
      .logout({
        logoutParams: {
          returnTo: window.location.origin,
        },
      })
      .subscribe();
  }
}