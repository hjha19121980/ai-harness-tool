import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

export type SourceType = 'zip' | 'figma' | 'requirements' | 'existing';
export type Tech = 'react' | 'next' | 'angular' | 'html';
export type ProjectMode = 'new' | 'existing';

export const STEPS = [
  { n: 1, label: 'Source', icon: 'layers', link: '/source' },
  { n: 2, label: 'Tech stack', icon: 'code', link: '/tech-stack' },
  { n: 3, label: 'Project', icon: 'folder', link: '/project' },
  { n: 4, label: 'Build', icon: 'hammer', link: '/build' },
  { n: 5, label: 'Refine', icon: 'chat', link: '/refine' },
  { n: 6, label: 'Handoff', icon: 'rocket', link: '/refine' },
] as const;

/** Shared state for the six-step Rapid Prototype flow. */
@Injectable({ providedIn: 'root' })
export class Wizard {
  private readonly router = inject(Router);

  readonly step = signal(1);
  /** Selected source; null until the user picks one (or clicks New prototype). */
  readonly sourceType = signal<SourceType | null>(null);
  readonly sourceFile = signal<string | null>(null);
  readonly figmaUrl = signal('');
  readonly appUrl = signal('');
  readonly tech = signal<Tech>('react');
  readonly projectMode = signal<ProjectMode>('new');
  readonly projectName = signal('Customer guidance prototype');
  readonly repoUrl = signal('');

  /** The "New prototype" flow: blank state, ZIP or image preselected. */
  startNew() {
    this.reset();
    this.router.navigateByUrl('/source/zip');
  }

  /** Back to a blank prototype. */
  reset() {
    this.step.set(0);
    this.sourceType.set(null);
    this.sourceFile.set(null);
    this.figmaUrl.set("");
    this.appUrl.set("");
    this.tech.set("react");
    this.projectMode.set("new");
    this.projectName.set("Customer guidance prototype");
    this.repoUrl.set("");
  }
}
