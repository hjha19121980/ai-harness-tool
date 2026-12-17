import { Component, ElementRef, HostListener, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Icon } from '../shared/icon';
import { Auth } from '../core/auth';
import { Projects } from '../core/projects';
import { STEPS, Wizard } from '../core/wizard';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, RouterLink, Icon],
  templateUrl: './shell.html',
  styleUrl: './shell.scss',
})
export class Shell {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly wizard = inject(Wizard);
  protected readonly auth = inject(Auth);
  protected readonly projects = inject(Projects).recent;
  protected readonly steps = STEPS;
  protected readonly menuOpen = signal(false);

  /** Step 1 links back to whichever source is currently selected. */
  protected link(link: string) {
    const t = this.wizard.sourceType();
    return link === '/source' && t ? `/source/${t}` : link;
  }

  protected newPrototype() {
    this.menuOpen.set(false);
    this.wizard.startNew();
  }

  protected signOut() {
    this.menuOpen.set(false);
    this.auth.signOut();
  }

  @HostListener('document:click', ['$event'])
  protected onDocClick(e: MouseEvent) {
    if (this.menuOpen() && !this.host.nativeElement.querySelector('.account')?.contains(e.target as Node)) this.menuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  protected onEsc() { this.menuOpen.set(false); }
}
