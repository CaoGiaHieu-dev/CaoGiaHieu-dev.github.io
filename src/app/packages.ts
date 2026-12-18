import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { PortfolioData } from './portfolio-data';
import { Translation } from './translation';
import { ScrollRevealDirective } from './scroll-reveal';
import { Architecture } from './architecture';

@Component({
  selector: 'app-packages',
  imports: [MatIconModule, ScrollRevealDirective, Architecture],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="opensource"
      class="py-14 sm:py-20 border-b border-stone-300/80 dark:border-zinc-800/90 scroll-mt-20"
    >
      <div class="max-w-6xl mx-auto px-4 sm:px-6">

        <!-- Editorial Section Rule Header -->
        <div appScrollReveal class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-6 border-b border-stone-900 dark:border-stone-200 mb-10">
          <h2 class="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-stone-950 dark:text-stone-50">
            {{ i18n.t().openSource.title }}
          </h2>
          <span class="text-xs sm:text-sm font-mono text-stone-500 dark:text-zinc-400">
            {{ i18n.t().openSource.meta }}
          </span>
        </div>

        <!-- Author & Maintainer -->
        <div class="space-y-4">
          <h3 class="text-xs font-mono font-semibold text-stone-600 dark:text-zinc-400">
            {{ i18n.t().openSource.authorLabel }}
          </h3>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            @for (pkg of data.publishedPackages; track pkg.id; let i = $index) {
              <article
                appScrollReveal
                [delay]="i * 60"
                class="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#141418] border border-stone-200/90 dark:border-zinc-800 flex flex-col justify-between gap-6"
              >
                <div class="space-y-3">
                  <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <span class="font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                      {{ pkg.pubPoints }}
                    </span>
                    @if (pkg.downloadsVi) {
                      <span class="font-semibold text-amber-700 dark:text-amber-400 tabular-nums">
                        {{ i18n.lang() === 'vi' ? pkg.downloadsVi : pkg.downloadsEn }}
                      </span>
                    }
                  </div>

                  <h4 class="font-display font-mono text-xl font-bold text-stone-950 dark:text-stone-50 tracking-tight">
                    {{ pkg.name }}
                  </h4>

                  <p class="text-sm text-stone-700 dark:text-zinc-300 leading-relaxed">
                    {{ i18n.lang() === 'vi' ? pkg.descriptionVi : pkg.descriptionEn }}
                  </p>

                  <p class="text-xs font-mono text-stone-500 dark:text-zinc-400">
                    @for (cap of pkg.capabilities; track cap; let last = $last) {
                      <span>{{ cap }}</span>
                      @if (!last) {
                        <span class="mx-1.5 text-stone-300 dark:text-zinc-600" aria-hidden="true">·</span>
                      }
                    }
                  </p>
                </div>

                <!-- Install & Verified Links -->
                <div class="space-y-3 pt-4 border-t border-stone-200/80 dark:border-zinc-800/80">
                  <div class="flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-stone-100/90 dark:bg-[#0c0c0f] border border-stone-200 dark:border-zinc-800 font-mono text-xs">
                    <span class="truncate text-stone-800 dark:text-zinc-200 select-all">
                      {{ pkg.installCommand }}
                    </span>
                    <button
                      type="button"
                      (click)="copyCommand(pkg.installCommand, pkg.name)"
                      class="px-2 py-1 min-h-[30px] rounded-lg text-stone-600 dark:text-zinc-400 hover:text-stone-950 dark:hover:text-stone-50 hover:bg-stone-200 dark:hover:bg-zinc-800 transition-colors shrink-0 inline-flex items-center gap-1 cursor-pointer"
                      [attr.aria-label]="'Copy install command for ' + pkg.name"
                    >
                      <mat-icon class="text-xs leading-none">
                        {{ copiedPackage() === pkg.name ? 'check' : 'content_copy' }}
                      </mat-icon>
                      <span>{{ copiedPackage() === pkg.name ? i18n.t().openSource.copied : i18n.t().openSource.copy }}</span>
                    </button>
                  </div>

                  <div class="flex items-center justify-end gap-5 text-xs font-mono font-semibold">
                    <a
                      [href]="pkg.githubUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="text-stone-700 dark:text-zinc-300 hover:text-blue-700 dark:hover:text-sky-400 inline-flex items-center gap-1 min-h-[34px] transition-colors"
                    >
                      <span>GitHub</span>
                      <mat-icon class="text-xs leading-none">open_in_new</mat-icon>
                    </a>
                    <a
                      [href]="pkg.pubDevUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="text-blue-700 dark:text-sky-400 hover:underline inline-flex items-center gap-1 min-h-[34px]"
                    >
                      <span>pub.dev</span>
                      <mat-icon class="text-xs leading-none">open_in_new</mat-icon>
                    </a>
                  </div>
                </div>
              </article>
            }
          </div>

          <!-- flutter-monorepo-codebase Interactive Blueprint -->
          <app-architecture></app-architecture>
        </div>

        <!-- Open Source Contributor (Merged PRs — Exact CV Entries) -->
        <div appScrollReveal class="mt-12 pt-10 border-t border-stone-300/80 dark:border-zinc-800/90 space-y-5">
          <h3 class="text-xs font-mono font-semibold text-stone-600 dark:text-zinc-400">
            {{ i18n.t().openSource.contributorLabel }}
          </h3>

          <div class="divide-y divide-stone-300/80 dark:divide-zinc-800/90 border-y border-stone-300/80 dark:border-zinc-800/90">
            @for (item of data.contributions; track item.id) {
              <div class="py-5 sm:py-6 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-start">
                <div class="lg:col-span-4 space-y-1">
                  <div class="font-display font-mono text-base font-bold text-stone-950 dark:text-stone-50">
                    {{ item.repository }}
                  </div>
                  <div class="text-xs font-mono text-stone-500 dark:text-zinc-400 leading-relaxed">
                    {{ item.scope }}
                  </div>
                  <div class="text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400 pt-0.5">
                    {{ i18n.lang() === 'vi' ? item.prSummaryVi : item.prSummaryEn }}
                  </div>
                </div>

                <div class="lg:col-span-6 text-sm sm:text-[15px] text-stone-700 dark:text-zinc-300 leading-relaxed">
                  {{ i18n.lang() === 'vi' ? item.descriptionVi : item.descriptionEn }}
                </div>

                <div class="lg:col-span-2 lg:text-right">
                  <a
                    [href]="item.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1 text-xs font-mono font-semibold text-blue-700 dark:text-sky-400 hover:underline whitespace-nowrap"
                  >
                    <span>{{ i18n.t().openSource.viewOnGithub }}</span>
                    <mat-icon class="text-xs leading-none">open_in_new</mat-icon>
                  </a>
                </div>
              </div>
            }
          </div>
        </div>

      </div>
    </section>
  `,
})
export class Packages {
  readonly data = inject(PortfolioData);
  readonly i18n = inject(Translation);
  readonly copiedPackage = signal<string | null>(null);

  copyCommand(cmd: string, pkgName: string): void {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(cmd).then(() => {
        this.copiedPackage.set(pkgName);
        setTimeout(() => this.copiedPackage.set(null), 2000);
      });
    }
  }
}
