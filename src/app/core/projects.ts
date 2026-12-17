import { Injectable, signal } from '@angular/core';

export interface RecentProject {
  id: string;
  name: string;
  initials: string;
  color: string;
}

const COLORS = ['#a7f0c8', '#ffe3cc', '#cfe0ff', '#f3d4ff', '#fff1b8'];

/** In-memory store for the "Recent projects" list (resets on page reload). */
@Injectable({ providedIn: 'root' })
export class Projects {
  private readonly _recent = signal<RecentProject[]>([
    this.make('Life Moments', 0),
    this.make('Retirement Advisor', 1),
  ]);
  readonly recent = this._recent.asReadonly();

  /** Adds a project to the top of the list; an existing name is moved to the top instead of duplicated. */
  add(name: string) {
    const clean = name.trim();
    if (!clean) return;
    this._recent.update((list) => {
      const existing = list.find((p) => p.name.toLowerCase() === clean.toLowerCase());
      const project = existing ?? this.make(clean, list.length);
      return [project, ...list.filter((p) => p !== existing)].slice(0, 2);
    });
  }

  private make(name: string, i: number): RecentProject {
    const words = name.split(/\s+/).filter(Boolean);
    const initials = (words.length > 1 ? words[0][0] + words[1][0] : name.slice(0, 2)).toUpperCase();
    return { id: crypto.randomUUID(), name, initials, color: COLORS[i % COLORS.length] };
  }
}
