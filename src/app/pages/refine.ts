import { Component, ElementRef, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Icon } from '../shared/icon';
import { Wizard } from '../core/wizard';

type Device = 'Desktop' | 'Tablet' | 'Mobile';
interface Msg { from: 'ai' | 'me'; text: string; }

@Component({
  selector: 'app-refine',
  imports: [Icon],
  templateUrl: './refine.html',
  styleUrl: './refine.scss',
})
export class RefinePage {
  protected readonly router = inject(Router);
  /** Logical screen size and bezel width of each device the preview emulates. */
  protected readonly devices: { name: Device; size: string; w: number; h: number; bezel: number }[] = [
    { name: 'Desktop', size: '1440 × 900', w: 1440, h: 900, bezel: 0 },
    { name: 'Tablet', size: '820 × 1180', w: 820, h: 1180, bezel: 14 },
    { name: 'Mobile', size: '390 × 844', w: 390, h: 844, bezel: 12 },
  ];
  private readonly stage = viewChild<ElementRef<HTMLElement>>('stage');
  private readonly stageWidth = signal(640);
  /** Device frame size (screen + bezel) and the scale that makes it fit the available preview width. */
  protected readonly view = computed(() => {
    const d = this.devices.find((x) => x.name === this.device())!;
    const w = d.w + d.bezel * 2;
    const h = d.h + d.bezel * 2;
    const avail = Math.max(240, this.stageWidth() - 64);
    return { w, h, scale: Math.min(1, avail / w) };
  });
  protected readonly device = signal<Device>('Desktop');
  protected readonly draft = signal('');
  protected readonly handedOff = signal(false);
  protected readonly messages = signal<Msg[]>([
    { from: 'ai', text: 'Your first version is ready. Tell me what you’d like to change, or select an element in the preview.' },
    { from: 'me', text: 'Make the primary call to action more prominent and add a comparison section.' },
    { from: 'ai', text: 'Done — I increased the CTA emphasis and added a responsive three-option comparison below the hero.' },
  ]);
  private readonly thread = viewChild<ElementRef<HTMLElement>>('thread');

  constructor() {
    inject(Wizard).step.set(5);
    afterNextRender(() => {
      const el = this.stage()?.nativeElement;
      if (!el) return;
      this.stageWidth.set(el.clientWidth);
      new ResizeObserver(() => this.stageWidth.set(el.clientWidth)).observe(el);
    });
  }

  protected get current() { return this.devices.find((d) => d.name === this.device())!; }

  protected suggest(text: string) { this.draft.set(text); }

  protected send() {
    const text = this.draft().trim();
    if (!text) return;
    this.messages.update((m) => [...m, { from: 'me', text }]);
    this.draft.set('');
    setTimeout(() => {
      this.messages.update((m) => [...m, { from: 'ai', text: `Got it — I’m applying “${text}” to the prototype now.` }]);
      this.scroll();
    }, 600);
    this.scroll();
  }

  private scroll() {
    setTimeout(() => { const el = this.thread()?.nativeElement; if (el) el.scrollTop = el.scrollHeight; });
  }
}
