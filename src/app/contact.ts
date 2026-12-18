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
      class="py-14 sm:py-20 scroll-mt-20"
    >
      <div class="max-w-6xl mx-auto px-4 sm:px-6 space-y-14 sm:space-y-16">

        <!-- Education Section (Matching Exact CV Order) -->
        <div appScrollReveal>
          <div class="flex items-baseline justify-between gap-2 pb-5 border-b border-stone-900 dark:border-stone-200">
            <h2 class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50">
              {{ i18n.t().education.title }}
            </h2>
            <span class="text-xs sm:text-sm font-mono tabular-nums text-stone-500 dark:text-zinc-400">
              {{ data.education.period }}
            </span>
          </div>

          <div class="py-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-stone-300/80 dark:border-zinc-800/90">
            <h3 class="font-display text-lg sm:text-xl font-bold text-stone-950 dark:text-stone-50">
              {{ i18n.lang() === 'vi' ? data.education.degreeVi : data.education.degreeEn }}
            </h3>
            <p class="text-sm sm:text-base font-medium text-blue-700 dark:text-sky-400">
              {{ i18n.lang() === 'vi' ? data.education.institutionVi : data.education.institutionEn }}
            </p>
          </div>
        </div>

        <!-- Contact Section (Strictly Gmail, GitHub, Facebook + CV PDF Download) -->
        <div appScrollReveal [delay]="60" class="space-y-8">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-5 border-b border-stone-900 dark:border-stone-200">
            <div>
              <h2 class="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-stone-950 dark:text-stone-50">
                {{ i18n.t().contact.title }}
              </h2>
              <p class="mt-2 text-sm sm:text-base text-stone-600 dark:text-zinc-400 max-w-xl">
                {{ i18n.t().contact.subtitle }}
              </p>
            </div>
          </div>

          <!-- Primary Gmail Banner + CV PDF -->
          <div class="p-6 sm:p-8 rounded-2xl bg-[#141418] text-stone-100 border border-stone-800 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div class="space-y-2">
              <p class="text-xs font-mono font-semibold text-amber-400">
                {{ i18n.t().contact.primaryEmail }}
              </p>
              <div class="font-display text-xl sm:text-2xl md:text-3xl font-bold font-mono tracking-tight text-stone-50 select-all break-all sm:break-normal">
                {{ data.profile.email }}
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                (click)="copyEmail()"
                class="px-4 py-2.5 min-h-[44px] rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-stone-100 text-xs font-mono font-semibold transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <mat-icon class="text-sm leading-none text-amber-400">
                  {{ emailCopied() ? 'check' : 'content_copy' }}
                </mat-icon>
                <span>{{ emailCopied() ? i18n.t().contact.copied : i18n.t().contact.copyEmail }}</span>
              </button>

              <a
                [href]="'mailto:' + data.profile.email"
                class="px-5 py-2.5 min-h-[44px] rounded-xl bg-sky-400 hover:bg-sky-300 text-stone-950 text-xs font-mono font-bold transition-colors inline-flex items-center gap-2 whitespace-nowrap"
              >
                <mat-icon class="text-sm leading-none">mail</mat-icon>
                <span>{{ i18n.t().contact.openMail }}</span>
              </a>

              <a
                [href]="data.profile.cvUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="px-4 py-2.5 min-h-[44px] rounded-xl bg-stone-100 hover:bg-white text-stone-950 text-xs font-mono font-bold transition-colors inline-flex items-center gap-2 whitespace-nowrap"
              >
                <mat-icon class="text-sm leading-none">description</mat-icon>
                <span>{{ i18n.t().contact.downloadCv }}</span>
              </a>
            </div>
          </div>

          <!-- GitHub & Facebook ONLY (Facebook displays clean name Cao Gia Hiếu, NEVER fb.me/...) -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <a
              [href]="data.profile.github"
              target="_blank"
              rel="noopener noreferrer"
              class="p-6 rounded-2xl bg-white dark:bg-[#141418] border border-stone-200/90 dark:border-zinc-800 hover:border-stone-400 dark:hover:border-zinc-600 transition-colors flex flex-col justify-between gap-5 group"
            >
              <div class="space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <h3 class="font-display text-lg font-bold text-stone-950 dark:text-stone-50">GitHub</h3>
                  <mat-icon class="text-sm leading-none text-stone-400 group-hover:text-stone-950 dark:group-hover:text-stone-50 transition-colors">
                    open_in_new
                  </mat-icon>
                </div>
                <p class="text-sm text-stone-600 dark:text-zinc-400 leading-relaxed">
                  {{ i18n.t().contact.githubDesc }}
                </p>
              </div>
              <div class="pt-3 border-t border-stone-200/80 dark:border-zinc-800/80 text-xs font-mono font-semibold text-stone-900 dark:text-zinc-200 group-hover:text-blue-700 dark:group-hover:text-sky-400 transition-colors truncate">
                github.com/CaoGiaHieu-dev
              </div>
            </a>

            <a
              [href]="data.profile.facebook"
              target="_blank"
              rel="noopener noreferrer"
              class="p-6 rounded-2xl bg-white dark:bg-[#141418] border border-stone-200/90 dark:border-zinc-800 hover:border-stone-400 dark:hover:border-zinc-600 transition-colors flex flex-col justify-between gap-5 group"
            >
              <div class="space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <h3 class="font-display text-lg font-bold text-stone-950 dark:text-stone-50">Facebook</h3>
                  <mat-icon class="text-sm leading-none text-stone-400 group-hover:text-stone-950 dark:group-hover:text-stone-50 transition-colors">
                    open_in_new
                  </mat-icon>
                </div>
                <p class="text-sm text-stone-600 dark:text-zinc-400 leading-relaxed">
                  {{ i18n.t().contact.facebookDesc }}
                </p>
              </div>
              <div class="pt-3 border-t border-stone-200/80 dark:border-zinc-800/80 text-xs font-mono font-semibold text-stone-900 dark:text-zinc-200 group-hover:text-blue-700 dark:group-hover:text-sky-400 transition-colors truncate">
                Cao Gia Hiếu
              </div>
            </a>
          </div>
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
