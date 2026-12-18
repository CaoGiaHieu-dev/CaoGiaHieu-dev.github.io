import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { OpenSourceContribution, PortfolioData, PubPackage } from './portfolio-data';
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
      class="py-16 sm:py-20 md:py-24 border-b border-zinc-200 dark:border-zinc-800/80 scroll-mt-20"
    >
      <div class="max-w-6xl mx-auto px-4 sm:px-6">

        <!-- Section Header -->
        <div appScrollReveal class="max-w-2xl mb-12 sm:mb-14">
          <p class="text-xs font-mono font-medium text-blue-600 dark:text-sky-400 mb-2">
            {{ i18n.t().openSource.kicker }}
          </p>
          <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            {{ i18n.t().openSource.title }}
          </h2>
          <p class="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {{ i18n.t().openSource.subtitle }}
          </p>
        </div>

        <!-- Part A: Flagship Pub.dev Packages (2 x 160/160 packages from CV) -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          @for (pkg of data.publishedPackages; track pkg.id; let i = $index) {
            <article
              appScrollReveal
              [delay]="i * 70"
              class="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors flex flex-col justify-between gap-6"
            >
              <div class="space-y-3">
                <!-- Clean unboxed pub.dev proof line -->
                <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  <span class="text-emerald-700 dark:text-emerald-400 font-semibold tabular-nums">
                    {{ pkg.pubPoints }}
                    @if (pkg.downloadsVi) {
                      <span class="text-zinc-400 dark:text-zinc-600 mx-1">·</span>
                      <span class="text-zinc-700 dark:text-zinc-300">
                        {{ i18n.lang() === 'vi' ? pkg.downloadsVi : pkg.downloadsEn }}
                      </span>
                    }
                  </span>
                  <span class="tabular-nums">{{ pkg.versionSpec }}</span>
                </div>

                <!-- Package Name -->
                <h3 class="text-xl font-bold font-mono tracking-tight text-zinc-950 dark:text-zinc-50">
                  {{ pkg.name }}
                </h3>

                <!-- Description -->
                <p class="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {{ i18n.lang() === 'vi' ? pkg.descriptionVi : pkg.descriptionEn }}
                </p>

                <!-- Unboxed capability list -->
                <p class="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  @for (h of pkg.highlights; track h; let last = $last) {
                    <span>{{ h }}</span>
                    @if (!last) {
                      <span class="mx-1.5 text-zinc-300 dark:text-zinc-600" aria-hidden="true">·</span>
                    }
                  }
                </p>
              </div>

              <!-- Install Command & Actions -->
              <div class="space-y-3 pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
                <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 font-mono text-xs">
                  <span class="truncate text-zinc-800 dark:text-zinc-200 select-all">
                    {{ pkg.installCommand }}
                  </span>
                  <button
                    type="button"
                    (click)="copyCommand(pkg.installCommand, pkg.name)"
                    class="px-2 py-1 min-h-[32px] rounded-lg text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 transition-colors shrink-0 inline-flex items-center gap-1 cursor-pointer"
                    [attr.aria-label]="'Copy install command for ' + pkg.name"
                  >
                    <mat-icon class="text-xs leading-none">
                      {{ copiedPackage() === pkg.name ? 'check' : 'content_copy' }}
                    </mat-icon>
                    <span>{{ copiedPackage() === pkg.name ? i18n.t().openSource.copied : i18n.t().openSource.copy }}</span>
                  </button>
                </div>

                <div class="flex items-center justify-between gap-3 text-xs font-mono">
                  <button
                    type="button"
                    (click)="selectedSnippet.set(pkg)"
                    class="text-blue-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1 min-h-[36px] cursor-pointer font-semibold"
                  >
                    <mat-icon class="text-sm leading-none">code</mat-icon>
                    <span>{{ i18n.t().openSource.viewCode }}</span>
                  </button>

                  <div class="flex items-center gap-4">
                    <a
                      [href]="pkg.githubUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 inline-flex items-center gap-1 min-h-[36px]"
                    >
                      <span>GitHub</span>
                      <mat-icon class="text-xs leading-none">open_in_new</mat-icon>
                    </a>
                    <a
                      [href]="pkg.pubDevUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 inline-flex items-center gap-1 min-h-[36px]"
                    >
                      <span>pub.dev</span>
                      <mat-icon class="text-xs leading-none">open_in_new</mat-icon>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          }
        </div>

        <!-- Part B: Monorepo Architecture Showcase -->
        <app-architecture></app-architecture>

        <!-- Part C: Merged Upstream PRs -->
        <div appScrollReveal class="pt-12 mt-12 border-t border-zinc-200 dark:border-zinc-800/80">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div class="max-w-2xl">
              <h3 class="text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                {{ i18n.t().openSource.mergedTitle }}
              </h3>
              <p class="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {{ i18n.t().openSource.mergedSubtitle }}
              </p>
            </div>

            <!-- Filter Tabs (Clean Segmented Control) -->
            <div class="inline-flex items-center gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 self-start md:self-auto shrink-0">
              <button
                type="button"
                (click)="activeCategory.set('all')"
                [class]="'px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ' + contribFilterClass('all')"
              >
                {{ i18n.t().openSource.filterAll }}
              </button>
              <button
                type="button"
                (click)="activeCategory.set('flutter')"
                [class]="'px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ' + contribFilterClass('flutter')"
              >
                {{ i18n.t().openSource.filterFlutter }}
              </button>
              <button
                type="button"
                (click)="activeCategory.set('ecosystem')"
                [class]="'px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ' + contribFilterClass('ecosystem')"
              >
                {{ i18n.t().openSource.filterEcosystem }}
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            @for (item of filteredContributions(); track item.id) {
              <article class="p-6 rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between gap-4">
                <div class="space-y-2.5">
                  <div class="flex items-center justify-between gap-2 text-xs font-mono">
                    <span class="text-zinc-700 dark:text-zinc-300 font-semibold truncate">
                      {{ item.repository }} · {{ item.scope }}
                    </span>
                    <span class="text-emerald-700 dark:text-emerald-400 font-semibold whitespace-nowrap shrink-0">
                      {{ i18n.lang() === 'vi' ? item.prCountVi : item.prCountEn }}
                    </span>
                  </div>

                  <h4 class="text-base font-bold text-zinc-950 dark:text-zinc-50 leading-snug">
                    {{ i18n.lang() === 'vi' ? item.titleVi : item.titleEn }}
                  </h4>

                  <p class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {{ i18n.lang() === 'vi' ? item.descriptionVi : item.descriptionEn }}
                  </p>
                </div>

                <div class="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex justify-end">
                  <a
                    [href]="item.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="text-xs font-mono font-semibold text-blue-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
                  >
                    <span>{{ i18n.t().openSource.viewOnGithub }}</span>
                    <mat-icon class="text-xs leading-none">open_in_new</mat-icon>
                  </a>
                </div>
              </article>
            }
          </div>
        </div>

      </div>

      <!-- Dart Snippet Modal -->
      @if (selectedSnippet(); as pkg) {
        <div
          class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/75 backdrop-blur-sm"
          (click)="selectedSnippet.set(null)"
        >
          <div
            class="rounded-2xl bg-zinc-950 border border-zinc-800 max-w-2xl w-full overflow-hidden shadow-2xl"
            (click)="$event.stopPropagation()"
          >
            <div class="px-5 py-4 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between gap-3">
              <div class="font-mono text-sm font-bold text-zinc-100">
                {{ pkg.name }}
                <span class="text-xs font-normal text-zinc-400 ml-1.5">{{ pkg.versionSpec }}</span>
              </div>
              <button
                type="button"
                (click)="selectedSnippet.set(null)"
                aria-label="Close modal"
                class="h-9 w-9 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 flex items-center justify-center cursor-pointer transition-colors"
              >
                <mat-icon class="text-base leading-none">close</mat-icon>
              </button>
            </div>

            <div class="p-5 overflow-x-auto touch-scroll max-h-[420px]">
              <pre class="font-mono text-xs text-sky-200 leading-relaxed whitespace-pre"><code>{{ pkg.dartSnippet }}</code></pre>
            </div>

            <div class="px-5 py-3.5 bg-zinc-900 border-t border-zinc-800 flex items-center justify-between gap-3">
              <a
                [href]="pkg.pubDevUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="text-xs font-mono font-semibold text-sky-400 hover:underline inline-flex items-center gap-1.5"
              >
                <span>{{ i18n.t().openSource.openPubDev }}</span>
                <mat-icon class="text-xs leading-none">open_in_new</mat-icon>
              </a>
              <button
                type="button"
                (click)="selectedSnippet.set(null)"
                class="px-4 py-2 min-h-[36px] rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs font-semibold cursor-pointer transition-colors"
              >
                {{ i18n.t().openSource.close }}
              </button>
            </div>
          </div>
        </div>
      }
    </section>
  `,
})
export class Packages {
  readonly data = inject(PortfolioData);
  readonly i18n = inject(Translation);
  readonly copiedPackage = signal<string | null>(null);
  readonly selectedSnippet = signal<PubPackage | null>(null);
  readonly activeCategory = signal<'all' | 'flutter' | 'ecosystem'>('all');

  readonly filteredContributions = computed<OpenSourceContribution[]>(() => {
    const cat = this.activeCategory();
    if (cat === 'all') return this.data.contributions;
    return this.data.contributions.filter((c) => c.category === cat);
  });

  copyCommand(cmd: string, pkgName: string): void {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(cmd).then(() => {
        this.copiedPackage.set(pkgName);
        setTimeout(() => this.copiedPackage.set(null), 2000);
      });
    }
  }

  contribFilterClass(category: 'all' | 'flutter' | 'ecosystem'): string {
    if (this.activeCategory() === category) {
      return 'bg-white text-zinc-950 shadow-xs border border-zinc-200 dark:bg-zinc-800 dark:text-zinc-50 dark:border-zinc-700 font-semibold';
    }
    return 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200 border border-transparent';
  }
}
