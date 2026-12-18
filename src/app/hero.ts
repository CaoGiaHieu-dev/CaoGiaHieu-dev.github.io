import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { HeroShowcaseItem, PortfolioData } from './portfolio-data';
import { Translation } from './translation';

@Component({
  selector: 'app-hero',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="relative pt-24 sm:pt-32 pb-14 sm:pb-20 border-b border-stone-300/80 dark:border-zinc-800/90 hero-ambient">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 space-y-12 sm:space-y-16">

        <!-- Main Split Hero -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">

          <!-- Left Column: Authentic CV Portrait Identity + Headline + Summary -->
          <div class="lg:col-span-7 flex flex-col justify-between gap-7">
            <div class="space-y-6">

              <!-- Real Portrait & Identity Lockup (Directly matching CV PDF) -->
              <div class="flex items-center gap-4 sm:gap-5">
                <div class="relative h-20 w-20 sm:h-24 sm:w-24 rounded-2xl overflow-hidden bg-stone-200 dark:bg-zinc-800 border border-stone-300 dark:border-zinc-700 shrink-0 shadow-sm">
                  @if (!avatarError()) {
                    <img
                      [src]="data.profile.avatarUrl"
                      [alt]="data.profile.name"
                      referrerpolicy="no-referrer"
                      (error)="avatarError.set(true)"
                      class="w-full h-full object-cover object-[center_18%]"
                    />
                  } @else {
                    <div class="w-full h-full flex items-center justify-center font-display font-bold text-xl text-stone-700 dark:text-zinc-200">
                      CGH
                    </div>
                  }
                </div>

                <div class="min-w-0 space-y-1">
                  <div class="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-stone-950 dark:text-stone-50">
                    {{ data.profile.name }}
                  </div>
                  <div class="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-sm font-semibold text-blue-700 dark:text-sky-400">
                    <span>{{ data.profile.role }}</span>
                    <span class="text-stone-400 dark:text-zinc-600" aria-hidden="true">·</span>
                    <span class="font-normal text-stone-600 dark:text-zinc-400">
                      {{ i18n.lang() === 'vi' ? data.profile.locationVi : data.profile.locationEn }}
                    </span>
                  </div>
                  <div class="text-xs font-mono text-stone-500 dark:text-zinc-400 truncate">
                    {{ data.profile.email }} · github.com/{{ data.profile.handle }}
                  </div>
                </div>
              </div>

              <!-- Expressive Editorial Display Headline -->
              <h1 class="font-display text-3xl sm:text-4xl xl:text-[44px] font-bold tracking-tight text-stone-950 dark:text-stone-50 leading-[1.12] max-w-2xl">
                <span>{{ i18n.t().hero.headlinePrefix }}</span>
                <span class="text-blue-700 dark:text-sky-400">{{ i18n.t().hero.headlineAccent }}</span>
                <span>{{ i18n.t().hero.headlineSuffix }}</span>
              </h1>

              <!-- Faithful CV Summary Prose -->
              <p class="text-[15px] sm:text-base text-stone-700 dark:text-zinc-300 leading-[1.72] max-w-2xl">
                {{ i18n.t().hero.summary }}
              </p>
            </div>

            <!-- Action Strip (1 Primary CTA + Clean Text Links) -->
            <div class="flex flex-wrap items-center gap-4 pt-1">
              <a
                [href]="data.profile.cvUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="px-5 py-3 min-h-[44px] rounded-xl bg-stone-950 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-stone-50 dark:text-stone-950 text-sm font-semibold transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <mat-icon class="text-base leading-none">description</mat-icon>
                <span>{{ i18n.t().hero.ctaCv }}</span>
              </a>

              <a
                href="#contact"
                class="px-5 py-3 min-h-[44px] rounded-xl bg-white hover:bg-stone-100 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-stone-300 dark:border-zinc-700 text-stone-900 dark:text-stone-100 text-sm font-semibold transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <span>{{ i18n.t().hero.ctaContact }}</span>
                <mat-icon class="text-base leading-none">arrow_forward</mat-icon>
              </a>

              <a
                [href]="data.profile.github"
                target="_blank"
                rel="noopener noreferrer"
                class="px-2 py-2 min-h-[44px] text-sm font-medium text-stone-700 dark:text-zinc-300 hover:text-blue-700 dark:hover:text-sky-400 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <span>GitHub</span>
                <mat-icon class="text-sm leading-none">open_in_new</mat-icon>
              </a>
            </div>
          </div>

          <!-- Right Column: Interactive Visual Showcase Studio Frame -->
          <div class="lg:col-span-5">
            <div class="h-full rounded-2xl bg-[#141418] text-stone-100 border border-stone-800/90 dark:border-zinc-800 overflow-hidden flex flex-col justify-between shadow-lg">

              <!-- Interactive Switcher Bar -->
              <div class="px-4 pt-4 pb-3 border-b border-zinc-800/90 space-y-3">
                <div class="flex items-center justify-between gap-2 text-xs font-mono text-zinc-400">
                  <span>{{ i18n.t().hero.showcaseCaption }}</span>
                  <span class="tabular-nums text-amber-400">{{ activeShowcase().period }}</span>
                </div>

                <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-1 p-1 rounded-xl bg-zinc-950/90 border border-zinc-800/90">
                  @for (item of data.heroShowcase; track item.id) {
                    <button
                      type="button"
                      (click)="activeShowcaseId.set(item.id)"
                      [class]="'px-2.5 py-2 rounded-lg text-[11px] font-medium whitespace-nowrap truncate transition-colors cursor-pointer ' + showcaseTabClass(item.id)"
                    >
                      {{ i18n.lang() === 'vi' ? item.tabVi : item.tabEn }}
                    </button>
                  }
                </div>
              </div>

              <!-- Bespoke Visual Diagram Canvas for Active CV Highlight -->
              <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                @if (activeShowcase(); as current) {
                  <div class="space-y-4">
                    <div>
                      <p class="text-xs font-mono text-sky-400 mb-1">
                        {{ i18n.lang() === 'vi' ? current.eyebrowVi : current.eyebrowEn }}
                      </p>
                      <h2 class="font-display text-lg sm:text-xl font-bold text-stone-50 leading-snug">
                        {{ i18n.lang() === 'vi' ? current.titleVi : current.titleEn }}
                      </h2>
                    </div>

                    <!-- Custom Domain Diagram Visual per Highlight -->
                    <div class="rounded-xl bg-[#0c0c0f] border border-zinc-800/90 p-4">
                      @if (current.id === 'wallet') {
                        <div class="space-y-3.5">
                          <div class="flex items-baseline justify-between">
                            <span class="text-2xl sm:text-3xl font-display font-extrabold font-mono tabular-nums text-amber-400">
                              {{ current.metricPrimary }}
                            </span>
                            <span class="text-xs font-mono font-semibold text-emerald-400 tabular-nums">
                              -70% latency
                            </span>
                          </div>
                          <div class="space-y-2 text-[11px] font-mono">
                            <div class="space-y-1">
                              <div class="flex justify-between text-zinc-400">
                                <span>Before</span>
                                <span class="tabular-nums">&gt;10.0s</span>
                              </div>
                              <div class="h-2 rounded-full bg-zinc-800 overflow-hidden">
                                <div class="h-full w-full rounded-full bg-zinc-500"></div>
                              </div>
                            </div>
                            <div class="space-y-1">
                              <div class="flex justify-between text-sky-300">
                                <span>After Optimization</span>
                                <span class="tabular-nums">~3.0s</span>
                              </div>
                              <div class="h-2 rounded-full bg-zinc-800 overflow-hidden">
                                <div class="h-full w-[30%] rounded-full bg-gradient-to-r from-sky-400 to-amber-400"></div>
                              </div>
                            </div>
                          </div>
                          <div class="pt-2 border-t border-zinc-800/80 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                            <span>Li.Fi · EVM / TRON / TBC</span>
                            <span class="text-stone-200">AEON Pay QR</span>
                          </div>
                        </div>
                      } @else if (current.id === 'ekyc') {
                        <div class="space-y-3.5">
                          <div class="flex items-baseline justify-between gap-2">
                            <span class="text-lg sm:text-xl font-display font-bold text-amber-400">
                              {{ current.metricPrimary }}
                            </span>
                            <span class="text-[11px] font-mono text-emerald-400">Production</span>
                          </div>
                          <div class="grid grid-cols-3 gap-2 text-center font-mono text-[11px]">
                            <div class="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
                              <div class="text-sky-400 font-semibold">OCR</div>
                              <div class="text-zinc-400 text-[10px] mt-0.5">Native SDK</div>
                            </div>
                            <div class="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
                              <div class="text-amber-400 font-semibold">NFC</div>
                              <div class="text-zinc-400 text-[10px] mt-0.5">Chip Read</div>
                            </div>
                            <div class="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
                              <div class="text-emerald-400 font-semibold">ML Kit</div>
                              <div class="text-zinc-400 text-[10px] mt-0.5">Liveness</div>
                            </div>
                          </div>
                          <div class="pt-2 border-t border-zinc-800/80 text-[11px] font-mono text-zinc-400 flex items-center justify-between">
                            <span>Flutter SDK ⇄ Method Channels</span>
                            <span class="text-stone-200">Android / iOS</span>
                          </div>
                        </div>
                      } @else if (current.id === 'opensource') {
                        <div class="space-y-3.5">
                          <div class="flex items-baseline justify-between gap-2">
                            <span class="text-2xl font-display font-extrabold font-mono tabular-nums text-emerald-400">
                              {{ current.metricPrimary }}
                            </span>
                            <span class="text-xs font-mono text-amber-400 tabular-nums">1.9k+ / mo</span>
                          </div>
                          <div class="space-y-2 text-xs font-mono">
                            <div class="flex items-center justify-between py-1.5 border-b border-zinc-800/80">
                              <span class="text-stone-200">http_security_pinning</span>
                              <span class="text-emerald-400 tabular-nums">160/160</span>
                            </div>
                            <div class="flex items-center justify-between py-1.5 border-b border-zinc-800/80">
                              <span class="text-stone-200">dynamic_logger</span>
                              <span class="text-emerald-400 tabular-nums">160/160</span>
                            </div>
                            <div class="flex items-center justify-between pt-1">
                              <span class="text-sky-400">flutter/packages</span>
                              <span class="text-stone-200 tabular-nums">3 merged PRs</span>
                            </div>
                          </div>
                        </div>
                      } @else {
                        <div class="space-y-3.5">
                          <div class="flex items-baseline justify-between gap-2">
                            <span class="text-2xl font-display font-extrabold font-mono tabular-nums text-sky-400">
                              {{ current.metricPrimary }}
                            </span>
                            <span class="text-xs font-mono text-amber-400">Pure Flutter</span>
                          </div>
                          <div class="grid grid-cols-4 gap-2 text-center font-mono text-[11px]">
                            <div class="py-2.5 px-1 rounded-lg bg-zinc-900 border border-zinc-800 text-stone-200">iOS</div>
                            <div class="py-2.5 px-1 rounded-lg bg-zinc-900 border border-zinc-800 text-stone-200">Android</div>
                            <div class="py-2.5 px-1 rounded-lg bg-zinc-900 border border-zinc-800 text-stone-200">Web</div>
                            <div class="py-2.5 px-1 rounded-lg bg-zinc-900 border border-zinc-800 text-stone-200">Desktop</div>
                          </div>
                          <div class="pt-2 border-t border-zinc-800/80 text-[11px] font-mono text-zinc-400 flex items-center justify-between">
                            <span>Job Seeker &amp; Recruiter</span>
                            <span class="text-stone-200">Offline-First</span>
                          </div>
                        </div>
                      }
                    </div>

                    <p class="text-xs sm:text-[13px] text-zinc-300 leading-relaxed">
                      {{ i18n.lang() === 'vi' ? current.detailVi : current.detailEn }}
                    </p>
                  </div>

                  <div class="pt-3 border-t border-zinc-800/90 text-[11px] font-mono text-zinc-400">
                    {{ current.techLine }}
                  </div>
                }
              </div>

            </div>
          </div>

        </div>

        <!-- Full-Width 4-Column Typographic Proof Rail (Below Split) -->
        <div class="grid grid-cols-2 lg:grid-cols-4 border-t border-stone-300/80 dark:border-zinc-800 pt-7 gap-y-6">
          <div class="pr-4 sm:pr-6 lg:border-r border-stone-300/80 dark:border-zinc-800/90 space-y-1">
            <div class="font-display text-2xl sm:text-3xl font-extrabold font-mono tabular-nums text-stone-950 dark:text-stone-50">
              {{ i18n.t().hero.proof1Value }}
            </div>
            <div class="text-xs sm:text-sm text-stone-600 dark:text-zinc-400 leading-snug">
              {{ i18n.t().hero.proof1Label }}
            </div>
          </div>

          <div class="pl-4 sm:pl-6 lg:px-6 lg:border-r border-stone-300/80 dark:border-zinc-800/90 space-y-1">
            <div class="font-display text-2xl sm:text-3xl font-extrabold font-mono tabular-nums text-blue-700 dark:text-sky-400">
              {{ i18n.t().hero.proof2Value }}
            </div>
            <div class="text-xs sm:text-sm text-stone-600 dark:text-zinc-400 leading-snug">
              {{ i18n.t().hero.proof2Label }}
            </div>
          </div>

          <div class="pr-4 sm:pr-6 lg:px-6 lg:border-r border-stone-300/80 dark:border-zinc-800/90 space-y-1">
            <div class="font-display text-2xl sm:text-3xl font-extrabold font-mono tabular-nums text-stone-950 dark:text-stone-50">
              {{ i18n.t().hero.proof3Value }}
            </div>
            <div class="text-xs sm:text-sm text-stone-600 dark:text-zinc-400 leading-snug">
              {{ i18n.t().hero.proof3Label }}
            </div>
          </div>

          <div class="pl-4 sm:pl-6 lg:pl-6 space-y-1">
            <div class="font-display text-2xl sm:text-3xl font-extrabold font-mono tabular-nums text-amber-700 dark:text-amber-400">
              {{ i18n.t().hero.proof4Value }}
            </div>
            <div class="text-xs sm:text-sm text-stone-600 dark:text-zinc-400 leading-snug">
              {{ i18n.t().hero.proof4Label }}
            </div>
          </div>
        </div>

      </div>
    </section>
  `,
})
export class Hero {
  readonly data = inject(PortfolioData);
  readonly i18n = inject(Translation);
  readonly avatarError = signal(false);
  readonly activeShowcaseId = signal<HeroShowcaseItem['id']>('wallet');

  readonly activeShowcase = computed<HeroShowcaseItem>(() => {
    const id = this.activeShowcaseId();
    return this.data.heroShowcase.find((item) => item.id === id) ?? this.data.heroShowcase[0];
  });

  showcaseTabClass(id: HeroShowcaseItem['id']): string {
    if (this.activeShowcaseId() === id) {
      return 'bg-zinc-800 text-stone-50 font-semibold border border-zinc-700';
    }
    return 'text-zinc-400 hover:text-stone-200 border border-transparent';
  }
}
