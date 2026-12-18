import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
  afterNextRender,
  OnDestroy,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { PortfolioData } from './portfolio-data';
import { Translation } from './translation';
import { Theme } from './theme';

@Component({
  selector: 'app-header',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="fixed top-0 left-0 right-0 z-50 bg-[#f6f5f0]/92 dark:bg-[#0c0c0e]/92 backdrop-blur-md border-b border-stone-300/80 dark:border-zinc-800/90 transition-colors duration-200">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 md:gap-8">

        <!-- Zone 1: Single-Line Brand Wordmark -->
        <a
          href="#"
          class="font-display text-base sm:text-lg font-extrabold tracking-tight text-stone-950 dark:text-stone-50 hover:text-blue-700 dark:hover:text-sky-400 transition-colors whitespace-nowrap shrink-0"
        >
          {{ data.profile.name }}
        </a>

        <!-- Zone 2: Clean Single-Line Nav Links (Matching Exact CV Flow) -->
        <nav class="hidden md:flex items-center gap-6 lg:gap-7 text-sm whitespace-nowrap" aria-label="Primary">
          <a
            href="#skills"
            [class]="'py-1.5 transition-colors relative whitespace-nowrap shrink-0 ' + navLinkClass('skills')"
          >
            {{ i18n.t().nav.skills }}
            @if (activeSection() === 'skills') {
              <span class="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-700 dark:bg-sky-400"></span>
            }
          </a>
          <a
            href="#experience"
            [class]="'py-1.5 transition-colors relative whitespace-nowrap shrink-0 ' + navLinkClass('experience')"
          >
            {{ i18n.t().nav.experience }}
            @if (activeSection() === 'experience') {
              <span class="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-700 dark:bg-sky-400"></span>
            }
          </a>
          <a
            href="#projects"
            [class]="'py-1.5 transition-colors relative whitespace-nowrap shrink-0 ' + navLinkClass('projects')"
          >
            {{ i18n.t().nav.projects }}
            @if (activeSection() === 'projects') {
              <span class="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-700 dark:bg-sky-400"></span>
            }
          </a>
          <a
            href="#opensource"
            [class]="'py-1.5 transition-colors relative whitespace-nowrap shrink-0 ' + navLinkClass('opensource')"
          >
            {{ i18n.t().nav.openSource }}
            @if (activeSection() === 'opensource') {
              <span class="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-700 dark:bg-sky-400"></span>
            }
          </a>
          <a
            href="#contact"
            [class]="'py-1.5 transition-colors relative whitespace-nowrap shrink-0 ' + navLinkClass('contact')"
          >
            {{ i18n.t().nav.contact }}
            @if (activeSection() === 'contact') {
              <span class="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-700 dark:bg-sky-400"></span>
            }
          </a>
        </nav>

        <!-- Zone 3: Theme, Language & Primary Resume Action -->
        <div class="flex items-center gap-2 shrink-0">
          <button
            type="button"
            (click)="theme.toggle()"
            [title]="theme.isDark() ? i18n.t().theme.switchToLight : i18n.t().theme.switchToDark"
            [attr.aria-label]="theme.isDark() ? i18n.t().theme.switchToLight : i18n.t().theme.switchToDark"
            class="h-9 w-9 rounded-lg flex items-center justify-center text-stone-600 dark:text-zinc-400 hover:text-stone-950 dark:hover:text-stone-50 hover:bg-stone-200/80 dark:hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
          >
            @if (theme.isDark()) {
              <mat-icon class="text-lg leading-none text-amber-400">light_mode</mat-icon>
            } @else {
              <mat-icon class="text-lg leading-none text-stone-700">dark_mode</mat-icon>
            }
          </button>

          <button
            type="button"
            (click)="toggleLanguage()"
            [title]="i18n.lang() === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt'"
            [attr.aria-label]="i18n.lang() === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt'"
            class="h-9 px-2.5 rounded-lg text-xs font-mono font-semibold text-stone-700 dark:text-zinc-300 hover:text-stone-950 dark:hover:text-stone-50 hover:bg-stone-200/80 dark:hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {{ i18n.lang().toUpperCase() }}
          </button>

          <a
            [href]="data.profile.cvUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[36px] rounded-lg bg-stone-950 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-stone-50 dark:text-stone-950 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <mat-icon class="text-sm leading-none">description</mat-icon>
            <span>{{ i18n.t().nav.downloadCv }}</span>
          </a>
        </div>

      </div>
    </header>
  `,
})
export class Header implements OnDestroy {
  readonly data = inject(PortfolioData);
  readonly i18n = inject(Translation);
  readonly theme = inject(Theme);
  readonly activeSection = signal<string>('skills');

  private observer: IntersectionObserver | null = null;

  constructor() {
    afterNextRender(() => {
      this.initScrollSpy();
    });
  }

  toggleLanguage(): void {
    const nextLang = this.i18n.lang() === 'vi' ? 'en' : 'vi';
    this.i18n.setLang(nextLang);
  }

  navLinkClass(section: string): string {
    return this.activeSection() === section
      ? 'text-stone-950 dark:text-stone-50 font-semibold'
      : 'text-stone-600 dark:text-zinc-400 hover:text-stone-950 dark:hover:text-stone-100 font-medium';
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
        rootMargin: '-20% 0px -60% 0px',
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
