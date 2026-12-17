import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Icon } from '../shared/icon';
import { Wizard } from '../core/wizard';
import { Projects } from '../core/projects';

@Component({
  selector: 'app-project',
  imports: [Icon],
  template: `
    <section class="card">
      <div class="card-head">
        <span class="num">03</span>
        <div>
          <h2>Set up your project</h2>
          <p>Create a fresh workspace or build within an existing codebase.</p>
        </div>
      </div>

      <div class="grid" role="radiogroup" aria-label="Project type">
        <button type="button" class="option" role="radio" [class.selected]="wizard.projectMode() === 'new'"
                [attr.aria-checked]="wizard.projectMode() === 'new'" (click)="wizard.projectMode.set('new')">
          <span class="ico plain"><app-icon name="folder" [size]="28" /></span>
          <span>
            <h3>Start a new project</h3>
            <p>Create a separate codebase from the selected source.</p>
            <small>For concepts and early validation</small>
          </span>
          @if (wizard.projectMode() === 'new') { <span class="tick"><app-icon name="check" [size]="14" /></span> }
        </button>
        <button type="button" class="option" role="radio" [class.selected]="wizard.projectMode() === 'existing'"
                [attr.aria-checked]="wizard.projectMode() === 'existing'" (click)="wizard.projectMode.set('existing')">
          <span class="ico dark">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.800-.3 5.500-1.400 5.500-6a4.600 4.600 0 0 0-1.300-3.200 4.200 4.200 0 0 0-.1-3.200s-1.100-.3-3.500 1.300a12.300 12.300 0 0 0-6.200 0C6.500 2.800 5.400 3.100 5.400 3.100a4.200 4.200 0 0 0-.1 3.200A4.600 4.600 0 0 0 4 9.500c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2V21"/></svg>
          </span>
          <span>
            <h3>Use an existing project</h3>
            <p>Connect a GitHub repository and work in a new branch.</p>
            <small>Your default branch remains untouched</small>
          </span>
          @if (wizard.projectMode() === 'existing') { <span class="tick"><app-icon name="check" [size]="14" /></span> }
        </button>
      </div>

      <div class="panel field">
        @if (wizard.projectMode() === 'new') {
          <label class="field-label" for="pname">Project name</label>
          <div class="input narrow">
            <input id="pname" type="text" [value]="wizard.projectName()" (input)="wizard.projectName.set($any($event.target).value)" />
          </div>
        } @else {
          <label class="field-label" for="repo">GitHub repository URL</label>
          <div class="input">
            <app-icon name="link" />
            <input id="repo" type="url" placeholder="https://github.com/org/repo"
                   [value]="wizard.repoUrl()" (input)="wizard.repoUrl.set($any($event.target).value)" />
          </div>
        }
        @if (error) { <p class="error" role="alert">{{ error }}</p> }
      </div>

      <div class="card-foot">
        <button type="button" class="btn btn-ghost" (click)="router.navigateByUrl('/tech-stack')">Back</button>
        <button type="button" class="btn btn-primary" (click)="create()">Create prototype <app-icon name="arrow" [size]="18" /></button>
      </div>
    </section>
  `,
  styles: `
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
    .option { min-height: 170px; padding: 30px 48px 30px 28px; gap: 22px; }
    .ico { width: 44px; height: 38px; }
    .ico.plain { background: transparent; color: var(--blue); }
    .option.selected .ico.plain { background: transparent; color: var(--blue); }
    .ico.dark, .option.selected .ico.dark { background: #1e2230; }
    .option h3 { font-size: 17px; margin-bottom: 4px; }
    .option p { font-size: 14.5px; margin-bottom: 14px; }
    small { color: var(--green); font-weight: 600; font-size: 12.5px; }
    .field { margin-top: 28px; padding: 28px 32px 32px; }
    .narrow { max-width: 540px; color: var(--ink); }
    @media (max-width: 800px) { .grid { grid-template-columns: 1fr; } }
  `,
})
export class ProjectPage {
  protected readonly router = inject(Router);
  protected readonly wizard = inject(Wizard);
  private readonly projects = inject(Projects);
  protected error = '';
  constructor() { this.wizard.step.set(3); }

  private repoName() {
    return this.wizard.repoUrl().trim().replace(/\/+$/, '').split('/').pop()!.replace(/\.git$/, '');
  }

  protected create() {
    if (this.wizard.projectMode() === 'new' && !this.wizard.projectName().trim()) {
      this.error = 'Give your project a name.'; return;
    }
    if (this.wizard.projectMode() === 'existing' && !/^https:\/\/github\.com\/[^/\s]+\/[^/\s]+/i.test(this.wizard.repoUrl().trim())) {
      this.error = 'Enter a valid GitHub repository URL.'; return;
    }
    this.error = '';
    this.projects.add(this.wizard.projectMode() === 'new' ? this.wizard.projectName() : this.repoName());
    this.router.navigateByUrl('/build');
  }
}
