import { computed, inject, Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { AuthService } from '@auth0/auth0-angular';
import { AuthenticatedUser } from './models/authenticated-user';

@Injectable({
    providedIn: 'root',
})
export class AuthState {
private readonly authService = inject(AuthService);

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

   logout(): void {
    this.authService
      .logout({
        logoutParams: {
          returnTo: window.location.origin,
        },
      })
      .subscribe();
  }
}
