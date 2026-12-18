import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
  afterNextRender,
  OnDestroy,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Translation } from './translation';

@Component({
  selector: 'app-mobile-nav',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav
      class="block md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#fafafb]/95 dark:bg-[#09090b]/95 backdrop-blur-md border-t border-zinc-200 dark:border-zinc-800 pb-safe"
      aria-label="Mobile Navigation"
    >
      <div class="grid grid-cols-5 items-center h-14 px-1">
        <a
          href="#experience"
          (click)="setActiveSection('experience')"
          [class]="'flex flex-col items-center justify-center min-h-[44px] transition-colors ' + tabClass('experience')"
        >
          <mat-icon class="text-lg leading-none">work_outline</mat-icon>
          <span class="text-[10px] mt-0.5 truncate max-w-[64px]">{{ i18n.t().nav.experience }}</span>
        </a>

        <a
          href="#projects"
          (click)="setActiveSection('projects')"
          [class]="'flex flex-col items-center justify-center min-h-[44px] transition-colors ' + tabClass('projects')"
        >
          <mat-icon class="text-lg leading-none">apps</mat-icon>
          <span class="text-[10px] mt-0.5 truncate max-w-[64px]">{{ i18n.t().nav.projects }}</span>
        </a>

        <a
          href="#opensource"
          (click)="setActiveSection('opensource')"
          [class]="'flex flex-col items-center justify-center min-h-[44px] transition-colors ' + tabClass('opensource')"
        >
          <mat-icon class="text-lg leading-none">code</mat-icon>
          <span class="text-[10px] mt-0.5 truncate max-w-[64px]">{{ i18n.t().nav.openSource }}</span>
        </a>

        <a
          href="#skills"
          (click)="setActiveSection('skills')"
          [class]="'flex flex-col items-center justify-center min-h-[44px] transition-colors ' + tabClass('skills')"
        >
          <mat-icon class="text-lg leading-none">tune</mat-icon>
          <span class="text-[10px] mt-0.5 truncate max-w-[64px]">{{ i18n.t().nav.skills }}</span>
        </a>

        <a
          href="#contact"
          (click)="setActiveSection('contact')"
          [class]="'flex flex-col items-center justify-center min-h-[44px] transition-colors ' + tabClass('contact')"
        >
          <mat-icon class="text-lg leading-none">mail_outline</mat-icon>
          <span class="text-[10px] mt-0.5 truncate max-w-[64px]">{{ i18n.t().nav.contact }}</span>
        </a>
      </div>
    </nav>
  `,
})
export class MobileNav implements OnDestroy {
  readonly i18n = inject(Translation);
  readonly activeSection = signal<string>('experience');

  private observer: IntersectionObserver | null = null;

  constructor() {
    afterNextRender(() => {
      this.initScrollSpy();
    });
  }

  setActiveSection(section: string): void {
    this.activeSection.set(section);
  }

  tabClass(section: string): string {
    return this.activeSection() === section
      ? 'text-blue-600 dark:text-sky-400 font-semibold'
      : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 font-medium';
  }

  private initScrollSpy(): void {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    const sectionIds = ['experience', 'projects', 'opensource', 'skills', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.activeSection.set(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-30% 0px -50% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => this.observer?.observe(el));
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}
