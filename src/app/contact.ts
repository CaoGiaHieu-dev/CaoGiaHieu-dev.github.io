import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { PortfolioData } from './portfolio-data';
import { Translation } from './translation';
import { ScrollRevealDirective } from './scroll-reveal';

@Component({
  selector: 'app-contact',
  imports: [MatIconModule, ScrollRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="contact"
      class="py-16 sm:py-20 md:py-24 scroll-mt-20"
    >
      <div class="max-w-5xl mx-auto px-4 sm:px-6">

        <!-- Section Header -->
        <div appScrollReveal class="max-w-2xl mb-12">
          <p class="text-xs font-mono font-medium text-blue-600 dark:text-sky-400 mb-2">
            {{ i18n.t().contact.kicker }}
          </p>
          <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            {{ i18n.t().contact.title }}
          </h2>
          <p class="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {{ i18n.t().contact.subtitle }}
          </p>
        </div>

        <!-- Primary Channel: Gmail + Resume Download -->
        <div
          appScrollReveal
          [delay]="60"
          class="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 mb-6"
        >
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div class="space-y-2">
              <p class="text-xs font-mono font-medium text-blue-600 dark:text-sky-400">
                {{ i18n.t().contact.primaryEmail }}
              </p>
              <div class="text-xl sm:text-2xl md:text-3xl font-bold font-mono tracking-tight text-zinc-950 dark:text-zinc-50 select-all break-all sm:break-normal">
                {{ data.profile.email }}
              </div>
              <p class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl">
                {{ i18n.t().contact.availableNote }}
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                (click)="copyEmail()"
                class="px-4 py-2.5 min-h-[44px] rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 text-xs font-mono font-semibold transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <mat-icon class="text-sm leading-none text-blue-600 dark:text-sky-400">
                  {{ emailCopied() ? 'check' : 'content_copy' }}
                </mat-icon>
                <span>{{ emailCopied() ? i18n.t().contact.copied : i18n.t().contact.copyEmail }}</span>
              </button>

              <a
                [href]="'mailto:' + data.profile.email"
                class="px-5 py-2.5 min-h-[44px] rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-zinc-950 text-xs font-mono font-semibold transition-colors inline-flex items-center gap-2 whitespace-nowrap"
              >
                <mat-icon class="text-sm leading-none">mail</mat-icon>
                <span>{{ i18n.t().contact.openMail }}</span>
              </a>

              <a
                [href]="data.profile.cvUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="px-4 py-2.5 min-h-[44px] rounded-xl bg-white hover:bg-zinc-100 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 text-xs font-mono font-semibold transition-colors inline-flex items-center gap-2 whitespace-nowrap"
              >
                <mat-icon class="text-sm leading-none text-zinc-500 dark:text-zinc-400">description</mat-icon>
                <span>{{ i18n.t().contact.downloadCv }}</span>
              </a>
            </div>
          </div>
        </div>

        <!-- Supporting Channels: GitHub & Facebook ONLY (Facebook displays clean name Cao Gia Hiếu) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <a
            appScrollReveal
            [delay]="110"
            [href]="data.profile.github"
            target="_blank"
            rel="noopener noreferrer"
            class="p-6 rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors flex flex-col justify-between gap-5 group"
          >
            <div class="space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <h3 class="text-base font-bold text-zinc-950 dark:text-zinc-50">GitHub</h3>
                <mat-icon class="text-sm leading-none text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors">
                  open_in_new
                </mat-icon>
              </div>
              <p class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {{ i18n.t().contact.githubDesc }}
              </p>
            </div>
            <div class="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 text-xs font-mono text-zinc-800 dark:text-zinc-200 group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors truncate">
              github.com/CaoGiaHieu-dev
            </div>
          </a>

          <a
            appScrollReveal
            [delay]="150"
            [href]="data.profile.facebook"
            target="_blank"
            rel="noopener noreferrer"
            class="p-6 rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors flex flex-col justify-between gap-5 group"
          >
            <div class="space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <h3 class="text-base font-bold text-zinc-950 dark:text-zinc-50">Facebook</h3>
                <mat-icon class="text-sm leading-none text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors">
                  open_in_new
                </mat-icon>
              </div>
              <p class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {{ i18n.t().contact.facebookDesc }}
              </p>
            </div>
            <div class="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 text-xs font-mono text-zinc-800 dark:text-zinc-200 group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors truncate">
              Cao Gia Hiếu
            </div>
          </a>
        </div>

      </div>
    </section>
  `,
})
export class Contact {
  readonly data = inject(PortfolioData);
  readonly i18n = inject(Translation);
  readonly emailCopied = signal(false);

  copyEmail(): void {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(this.data.profile.email).then(() => {
        this.emailCopied.set(true);
        setTimeout(() => this.emailCopied.set(false), 2000);
      });
    }
  }
}
