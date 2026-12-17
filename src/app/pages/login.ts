import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../core/auth';

/** Temporary placeholder — replace with the real login screen. */
@Component({
  selector: 'app-login',
  template: `
    <main>
      <img src="images/capgeminiBlue.svg" alt="Capgemini" />
      <h1 class="serif">You’ve signed out</h1>
      <p>The login screen will go here.</p>
      <button type="button" class="btn btn-primary" (click)="signIn()">Sign in again</button>
    </main>
  `,
  styles: `
    main { min-height: 100vh; display: grid; place-content: center; justify-items: center; gap: 14px; text-align: center; }
    img { width: 150px; margin-bottom: 12px; }
    h1 { font-size: 30px; }
  `,
})
export class LoginPage {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);
  protected signIn() {
    this.auth.signIn({ name: 'Alex Smith', role: 'Product designer', email: 'alex.smith@example.com' });
    this.router.navigateByUrl('/source');
  }
}
