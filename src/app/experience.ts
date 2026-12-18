import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PortfolioData } from './portfolio-data';
import { Translation } from './translation';
import { ScrollRevealDirective } from './scroll-reveal';

@Component({
  selector: 'app-experience',
  imports: [ScrollRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="experience"
      class="py-14 sm:py-20 border-b border-stone-300/80 dark:border-zinc-800/90 scroll-mt-20"
    >
      <div class="max-w-6xl mx-auto px-4 sm:px-6">

        <!-- Editorial Section Rule Header -->
        <div appScrollReveal class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-6 border-b border-stone-900 dark:border-stone-200">
          <h2 class="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-stone-950 dark:text-stone-50">
            {{ i18n.t().experience.title }}
          </h2>
          <span class="text-xs sm:text-sm font-mono tabular-nums text-stone-500 dark:text-zinc-400">
            {{ i18n.t().experience.meta }}
          </span>
        </div>

        <!-- Full Career Timeline (All CV Entries & All 6 GMO Projects Immediately Visible) -->
        <div class="divide-y divide-stone-300/80 dark:divide-zinc-800/90">
          @for (exp of data.experiences; track exp.id; let i = $index) {
            <article
              appScrollReveal
              [delay]="i * 50"
              class="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
            >
              <!-- Left Column: Role, Company, Dates -->
              <div class="lg:col-span-4 space-y-1.5">
                <p class="text-xs font-mono tabular-nums font-semibold text-amber-700 dark:text-amber-400">
                  {{ i18n.lang() === 'vi' ? exp.periodVi : exp.periodEn }}
                </p>
                <h3 class="font-display text-xl sm:text-2xl font-bold tracking-tight text-stone-950 dark:text-stone-50">
                  {{ exp.company }}
                </h3>
                <p class="text-sm font-semibold text-blue-700 dark:text-sky-400">
                  {{ exp.role }}
                </p>
                @if (exp.stack) {
                  <p class="pt-1.5 text-xs font-mono text-stone-500 dark:text-zinc-400 leading-relaxed">
                    {{ exp.stack }}
                  </p>
                }
              </div>

              <!-- Right Column: Impact Bullets & Full Sub-Project Grid -->
              <div class="lg:col-span-8 space-y-6">
                <ul class="space-y-3 text-[15px] text-stone-800 dark:text-zinc-200 leading-[1.68]">
                  @for (point of (i18n.lang() === 'vi' ? exp.summaryVi : exp.summaryEn); track point) {
                    <li class="flex items-start gap-3">
                      <span class="mt-2.5 h-1.5 w-1.5 rounded-full bg-stone-400 dark:bg-zinc-500 shrink-0" aria-hidden="true"></span>
                      <span>{{ point }}</span>
                    </li>
                  }
                </ul>

                <!-- All Sub-Projects Visible (No Hidden Tabs!) -->
                @if (exp.subProjects && exp.subProjects.length > 0) {
                  <div class="pt-5 border-t border-stone-300/70 dark:border-zinc-800 space-y-4">
                    <div class="flex items-center justify-between gap-2">
                      <h4 class="text-xs font-mono font-semibold text-stone-600 dark:text-zinc-400">
                        {{ i18n.t().experience.projectsLabel }}
                      </h4>
                      <span class="text-xs font-mono tabular-nums text-stone-500 dark:text-zinc-500">
                        {{ exp.subProjects.length }} {{ i18n.lang() === 'vi' ? 'dự án' : 'projects' }}
                      </span>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      @for (sub of exp.subProjects; track sub.id) {
                        <div
                          [class]="
                            'p-5 rounded-2xl bg-white dark:bg-[#141418] border border-stone-200/90 dark:border-zinc-800 flex flex-col justify-between gap-3 ' +
                            (sub.featured ? 'sm:col-span-2' : '')
                          "
                        >
                          <div class="space-y-2">
                            <div class="flex flex-wrap items-baseline justify-between gap-2">
                              <div class="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                                <h5 class="font-display text-base font-bold text-stone-950 dark:text-stone-50">
                                  {{ sub.name }}
                                </h5>
                                @if (sub.badge) {
                                  <span class="text-xs font-mono font-semibold text-blue-700 dark:text-sky-400">
                                    · {{ sub.badge }}
                                  </span>
                                }
                              </div>
                              <span class="text-xs font-mono tabular-nums text-stone-500 dark:text-zinc-400 shrink-0">
                                {{ sub.period }}
                              </span>
                            </div>

                            <p class="text-xs font-mono text-stone-500 dark:text-zinc-400 leading-relaxed">
                              {{ sub.stack }}
                            </p>

                            <ul class="pt-1 space-y-2 text-sm text-stone-700 dark:text-zinc-300 leading-relaxed">
                              @for (bullet of (i18n.lang() === 'vi' ? sub.highlightsVi : sub.highlightsEn); track bullet) {
                                <li class="flex items-start gap-2.5">
                                  <span class="mt-2 h-1 w-1 rounded-full bg-blue-700 dark:bg-sky-400 shrink-0" aria-hidden="true"></span>
                                  <span>{{ bullet }}</span>
                                </li>
                              }
                            </ul>
                          </div>
                        </div>
                      }
                    </div>
                  </div>
                }
              </div>
            </article>
          }
        </div>

      </div>
    </section>
  `,
})
export class Experience {
  readonly data = inject(PortfolioData);
  readonly i18n = inject(Translation);
}
