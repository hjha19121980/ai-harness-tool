import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Icon } from '../shared/icon';
import { TechLogo } from '../shared/tech-logo';
import { Tech, Wizard } from '../core/wizard';

@Component({
  selector: 'app-tech-stack',
  imports: [Icon, TechLogo],
  template: `
    <section class="card">
      <div class="card-head">
        <span class="num">02</span>
        <div>
          <h2>Select a technology</h2>
          <p>Choose the framework that matches the intended engineering handoff.</p>
        </div>
      </div>

      <div class="grid" role="radiogroup" aria-label="Technology">
        @for (t of techs; track t.id) {
          <button type="button" class="option" role="radio" [class.selected]="wizard.tech() === t.id"
                  [attr.aria-checked]="wizard.tech() === t.id" (click)="wizard.tech.set(t.id)">
            <span class="logo"><app-tech-logo [tech]="t.id" /></span>
            <span class="txt"><h3>{{ t.name }}</h3><p>{{ t.desc }}</p></span>
            @if (t.recommended) { <span class="rec">Recommended</span> }
            @if (wizard.tech() === t.id) { <span class="tick"><app-icon name="check" [size]="14" /></span> }
          </button>
        }
      </div>

      <div class="included">
        <app-icon name="code" />
        <div>
          <strong>Included in every project</strong>
          <span>Responsive layout, accessible components, design tokens, and a documented project structure.</span>
        </div>
      </div>

      <div class="card-foot">
        <button type="button" class="btn btn-ghost" (click)="router.navigateByUrl('/source/zip')">Back</button>
        <button type="button" class="btn btn-primary" (click)="router.navigateByUrl('/project')">Continue to project <app-icon name="arrow" [size]="18" /></button>
      </div>
    </section>
  `,
  styles: `
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
    .option { align-items: center; min-height: 118px; padding: 24px 48px 24px 24px; gap: 22px; }
    .logo { width: 56px; height: 48px; border-radius: 12px; border: 1px solid var(--line); background: #fff; display: grid; place-items: center; flex: none; }
    .txt { flex: 1; }
    .option p { margin-top: 8px; }
    .rec { font-size: 11px; letter-spacing: .1em; text-transform: uppercase; color: var(--green); background: var(--green-soft); padding: 5px 10px; border-radius: 6px; margin-right: 0; font-weight: 600; }
    .included {
      display: flex; gap: 16px; align-items: flex-start; background: var(--navy); color: #7ea4ff;
      border-radius: 12px; padding: 22px 26px; margin-top: 28px;
    }
    .included strong { display: block; color: #fff; font-size: 15.5px; margin-bottom: 6px; }
    .included span { font-size: 13.5px; color: #8fb0ff; }
    @media (max-width: 800px) { .grid { grid-template-columns: 1fr; } }
  `,
})
export class TechStackPage {
  protected readonly router = inject(Router);
  protected readonly wizard = inject(Wizard);
  protected readonly techs: { id: Tech; name: string; desc: string; recommended?: boolean }[] = [
    { id: 'react', name: 'React + Vite', desc: 'Fast, flexible prototypes', recommended: true },
    { id: 'next', name: 'Next.js', desc: 'Full-stack React framework' },
    { id: 'angular', name: 'Angular', desc: 'Structured enterprise apps' },
    { id: 'html', name: 'HTML + CSS', desc: 'Lightweight static experience' },
  ];
  constructor() { this.wizard.step.set(2); }
}
