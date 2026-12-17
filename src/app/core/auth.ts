import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Wizard } from './wizard';

export interface User {
  name: string;
  role: string;
  email: string;
}

/**
 * Holds the signed-in user. The login screen will call `signIn()` with the real user;
 * until it exists, a placeholder user is seeded so the shell has something to show.
 */
@Injectable({ providedIn: 'root' })
export class Auth {
  private readonly router = inject(Router);
  private readonly wizard = inject(Wizard);

  readonly user = signal<User | null>({ name: 'Alex Smith', role: 'Product designer', email: 'alex.smith@example.com' });
  readonly initials = computed(() => {
    const parts = (this.user()?.name ?? '').split(/\s+/).filter(Boolean);
    return ((parts[0]?.[0] ?? '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
  });

  signIn(user: User) { this.user.set(user); }

  signOut() {
    this.user.set(null);
    this.wizard.reset();
    this.router.navigateByUrl('/login');
  }
}
