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
      class="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#f6f5f0]/95 dark:bg-[#0c0c0e]/95 backdrop-blur-lg border-t border-stone-300/90 dark:border-zinc-800 pb-safe"
      aria-label="Mobile Navigation"
    >
      <div class="grid grid-cols-5 h-14 max-w-md mx-auto">
        <a
          href="#skills"
          [class]="'flex flex-col items-center justify-center gap-0.5 transition-colors ' + tabClass('skills')"
        >
          <mat-icon class="text-[20px] leading-none">tune</mat-icon>
          <span class="text-[10px] font-medium truncate max-w-[60px]">{{ i18n.t().nav.skills }}</span>
        </a>

        <a
          href="#experience"
          [class]="'flex flex-col items-center justify-center gap-0.5 transition-colors ' + tabClass('experience')"
        >
          <mat-icon class="text-[20px] leading-none">work_outline</mat-icon>
          <span class="text-[10px] font-medium truncate max-w-[60px]">{{ i18n.t().nav.experience }}</span>
        </a>

        <a
          href="#projects"
          [class]="'flex flex-col items-center justify-center gap-0.5 transition-colors ' + tabClass('projects')"
        >
          <mat-icon class="text-[20px] leading-none">apps</mat-icon>
          <span class="text-[10px] font-medium truncate max-w-[60px]">{{ i18n.t().nav.projects }}</span>
        </a>

        <a
          href="#opensource"
          [class]="'flex flex-col items-center justify-center gap-0.5 transition-colors ' + tabClass('opensource')"
        >
          <mat-icon class="text-[20px] leading-none">code</mat-icon>
          <span class="text-[10px] font-medium truncate max-w-[60px]">{{ i18n.t().nav.openSource }}</span>
        </a>

        <a
          href="#contact"
          [class]="'flex flex-col items-center justify-center gap-0.5 transition-colors ' + tabClass('contact')"
        >
          <mat-icon class="text-[20px] leading-none">mail_outline</mat-icon>
          <span class="text-[10px] font-medium truncate max-w-[60px]">{{ i18n.t().nav.contact }}</span>
        </a>
      </div>
    </nav>
  `,
})
export class MobileNav implements OnDestroy {
  readonly i18n = inject(Translation);
  readonly activeSection = signal<string>('skills');
  private observer: IntersectionObserver | null = null;

  constructor() {
    afterNextRender(() => {
      this.initScrollSpy();
    });
  }

  tabClass(section: string): string {
    return this.activeSection() === section
      ? 'text-blue-700 dark:text-sky-400 font-semibold'
      : 'text-stone-500 dark:text-zinc-400';
  }

  private initScrollSpy(): void {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    const sectionIds = ['skills', 'experience', 'projects', 'opensource', 'contact'];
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
        rootMargin: '-25% 0px -55% 0px',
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
