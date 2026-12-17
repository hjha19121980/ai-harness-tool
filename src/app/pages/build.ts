import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Icon } from '../shared/icon';
import { Wizard } from '../core/wizard';

@Component({
  selector: 'app-build',
  imports: [Icon],
  template: `
    <section class="card">
      <div class="hero">
        <span class="ring"><span class="core"><app-icon name="check" [size]="40" /></span></span>
        <span class="eyebrow">Build complete</span>
        <h2 class="serif">The first version is ready</h2>
        <p>Review the generated screens, components, and design-system mapping before refinement.</p>
      </div>

      <ul class="stats">
        @for (s of stats; track s.title) {
          <li>
            <span class="ok"><app-icon name="check" [size]="18" /></span>
            <span><strong>{{ s.title }}</strong><small>{{ s.desc }}</small></span>
          </li>
        }
      </ul>

      <div class="browser">
        <div class="chrome">
          <span class="dots"><i></i><i></i><i></i></span>
          <span class="url">customer-guidance.preview.app</span>
          <app-icon name="external" [size]="18" />
        </div>
        <div class="page">
          <aside><img src="images/capgeminiBlue.svg" alt="Capgemini" /><i></i><i></i><i></i></aside>
          <div class="copy">
            <span class="kicker">Plan with confidence</span>
            <h3 class="serif">Guidance for every chapter</h3>
            <p>Build a financial strategy designed around your goals.</p>
            <span class="cta">Start planning</span>
          </div>
          <div class="art" aria-hidden="true"><b class="o"></b><b class="g"></b><b class="p"></b></div>
        </div>
      </div>

      <div class="card-foot">
        <span>Build completed without errors</span>
        <button type="button" class="btn btn-primary" (click)="router.navigateByUrl('/refine')">Open refinement studio <app-icon name="arrow" [size]="18" /></button>
      </div>
    </section>
  `,
  styles: `
    .card { padding: 48px 48px 32px; }
    .hero { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 12px; margin-bottom: 36px; }
    .ring { width: 88px; height: 88px; border-radius: 50%; background: var(--blue-soft); display: grid; place-items: center; margin-bottom: 8px; }
    .core { width: 68px; height: 68px; border-radius: 50%; background: var(--blue); color: #fff; display: grid; place-items: center; }
    .eyebrow { color: var(--blue); letter-spacing: .18em; text-transform: uppercase; font-weight: 700; font-size: 11.5px; }
    h2 { font-size: 33px; line-height: 1.15; }
    .hero p { font-size: 16px; }
    .stats { list-style: none; margin: 0 0 28px; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); border: 1px solid var(--line); border-radius: 12px; }
    .stats li { display: flex; align-items: center; gap: 16px; padding: 20px 24px; }
    .stats li + li { border-left: 1px solid var(--line); }
    .ok { width: 40px; height: 40px; border-radius: 50%; background: var(--green-soft); color: var(--green); display: grid; place-items: center; flex: none; }
    .stats strong { display: block; color: var(--ink); font-size: 15.5px; }
    .stats small { font-size: 12.5px; }
    .browser { border: 1px solid var(--line); border-radius: 12px; overflow: hidden; }
    .chrome { display: flex; align-items: center; gap: 16px; height: 44px; padding: 0 20px; background: #f1f2f7; border-bottom: 1px solid var(--line); color: var(--text); font-size: 12px; }
    .dots { display: flex; gap: 6px; } .dots i { width: 10px; height: 10px; border-radius: 50%; background: #c9ccd8; }
    .url { flex: 1; text-align: center; }
    .page { display: grid; grid-template-columns: 220px 1fr 36%; background: #f6f4f0; min-height: 300px; }
    aside { padding: 36px 32px; display: flex; flex-direction: column; gap: 14px; border-right: 1px solid #ddd9d2; }
    aside img { width: 90px; margin-bottom: 12px; }
    aside i { height: 6px; width: 88px; background: #d7d9e1; border-radius: 3px; }
    .copy { padding: 54px 40px; display: flex; flex-direction: column; align-items: flex-start; gap: 14px; }
    .kicker { color: var(--blue); font-size: 11px; letter-spacing: .14em; text-transform: uppercase; font-weight: 700; }
    .copy h3 { font-size: 29.5px; line-height: 1.15; }
    .copy p { font-size: 12.5px; }
    .cta { background: var(--blue); color: #fff; font-size: 11.5px; padding: 10px 16px; border-radius: 3px; }
    .art { position: relative; background: #ffe7d1; margin: 40px 40px 40px 0; overflow: hidden; }
    .art b { position: absolute; border-radius: 50%; }
    .o { background: #ff9822; width: 70%; aspect-ratio: 1; top: -22%; right: -14%; }
    .g { background: #a3f0c0; width: 36%; aspect-ratio: 1; left: 18%; top: 42%; }
    .p { background: #4d1a6e; width: 50%; aspect-ratio: 1; left: -8%; bottom: -28%; }
    @media (max-width: 900px) { .stats { grid-template-columns: 1fr; } .stats li + li { border-left: 0; border-top: 1px solid var(--line); } .page { grid-template-columns: 1fr; } .art { min-height: 200px; margin: 0 24px 24px; } aside { display: none; } .card { padding: 28px 20px; } }
  `,
})
export class BuildPage {
  protected readonly router = inject(Router);
  protected readonly stats = [
    { title: '12 screens created', desc: 'Responsive layouts and routes' },
    { title: '28 components', desc: 'Reusable and accessible' },
    { title: 'Design system aligned', desc: 'Tokens and patterns applied' },
  ];
  constructor() { inject(Wizard).step.set(4); }
}
