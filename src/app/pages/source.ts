import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';
import { Icon } from '../shared/icon';
import { SourceType, Wizard } from '../core/wizard';

interface Option { type: SourceType; icon: string; title: string; desc: string; }

@Component({
  selector: 'app-source',
  imports: [Icon],
  templateUrl: './source.html',
  styleUrl: './source.scss',
})
export class SourcePage {
  private readonly router = inject(Router);
  protected readonly wizard = inject(Wizard);
  protected readonly options: Option[] = [
    { type: 'zip', icon: 'upload', title: 'ZIP or image', desc: 'Screens and visual references' },
    { type: 'figma', icon: 'figma', title: 'Figma URL', desc: 'Frames, styles and components' },
    { type: 'requirements', icon: 'file', title: 'Requirements', desc: 'BRD, concept or product brief' },
    { type: 'existing', icon: 'window', title: 'Existing app', desc: 'Start from a live experience' },
  ];
  protected readonly type = toSignal(
    inject(ActivatedRoute).paramMap.pipe(map((p) => (p.get('type') as SourceType | null))),
    { initialValue: null as SourceType | null },
  );
  protected readonly dragging = signal(false);
  protected readonly attempted = signal(false);

  protected readonly urlError = computed(() => {
    if (!this.attempted()) return '';
    const t = this.type();
    if (t === 'figma') return /^https:\/\/(www\.)?figma\.com\/.+/i.test(this.wizard.figmaUrl().trim()) ? '' : 'Enter a valid Figma link, e.g. https://www.figma.com/design/…';
    if (t === 'existing') return /^https?:\/\/.+\..+/i.test(this.wizard.appUrl().trim()) ? '' : 'Enter a valid URL, e.g. https://your-app.com';
    return '';
  });

  constructor() {
    effect(() => { this.wizard.sourceType.set(this.type()); this.wizard.step.set(this.type() ? 1 : 0); this.attempted.set(false); });
  }

  protected select(t: SourceType) { this.router.navigate(['/source', t]); }

  protected onFiles(files: FileList | null) {
    const f = files?.item(0);
    if (f) this.wizard.sourceFile.set(f.name);
    this.dragging.set(false);
  }

  protected drop(e: DragEvent) { e.preventDefault(); this.onFiles(e.dataTransfer?.files ?? null); }

  protected next() {
    if (!this.type()) return;
    this.attempted.set(true);
    if (this.type() === 'figma' || this.type() === 'existing') {
      if (this.urlError()) return;
    }
    this.router.navigateByUrl('/tech-stack');
  }
}
