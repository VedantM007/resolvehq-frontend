import { Component, inject } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '@auth0/auth0-angular';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [
  FormsModule,
  ReactiveFormsModule,
  RouterLink,
  MatButtonModule,
  MatFormFieldModule,
  MatIconModule,
  MatInputModule,
  ],
  templateUrl: './sign-in.html',
  styleUrl: './sign-in.scss',
})
export class SignIn {
  private readonly authService = inject(AuthService);

  isRedirecting = false;
  statusMessage = '';

  readonly email = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.email],
  });

  onSignIn(): void {
    this.email.markAsTouched();
    this.statusMessage = '';

    if (this.email.invalid || this.isRedirecting) {
      return;
    }

    this.isRedirecting = true;

    this.authService
  .loginWithRedirect({
    appState: {
      target: '/dashboard',
    },
    authorizationParams: {
      connection: 'google-oauth2',
      login_hint: this.email.value,
    },
  })
  .subscribe({
    error: () => {
      this.isRedirecting = false;
      this.statusMessage =
        'Unable to start sign-in. Please try again.';
    },
  });
  }
}