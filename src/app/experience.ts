import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { PortfolioData, SubProject } from './portfolio-data';
import { Translation } from './translation';
import { ScrollRevealDirective } from './scroll-reveal';

@Component({
  selector: 'app-experience',
  imports: [ScrollRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="experience"
      class="py-16 sm:py-20 md:py-24 border-b border-zinc-200 dark:border-zinc-800/80 scroll-mt-20"
    >
      <div class="max-w-6xl mx-auto px-4 sm:px-6">

        <!-- Section Header -->
        <div appScrollReveal class="max-w-2xl mb-12 sm:mb-16">
          <p class="text-xs font-mono font-medium text-blue-600 dark:text-sky-400 mb-2">
            {{ i18n.t().experience.kicker }}
          </p>
          <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            {{ i18n.t().experience.title }}
          </h2>
          <p class="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {{ i18n.t().experience.subtitle }}
          </p>
        </div>

        <!-- Experience Entries -->
        <div class="divide-y divide-zinc-200 dark:divide-zinc-800/80">
          @for (exp of data.experiences; track exp.id; let i = $index) {
            <article
              appScrollReveal
              [delay]="i * 60"
              class="py-8 sm:py-10 first:pt-0 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
            >
              <!-- Left Column: Company, Role & Period -->
              <div class="lg:col-span-4 space-y-1.5">
                <p class="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                  {{ i18n.lang() === 'vi' ? exp.periodVi : exp.periodEn }}
                </p>
                <h3 class="text-lg sm:text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {{ exp.company }}
                </h3>
                <p class="text-sm font-semibold text-blue-600 dark:text-sky-400">
                  {{ i18n.lang() === 'vi' ? exp.roleVi : exp.roleEn }}
                </p>
                @if (exp.stack) {
                  <p class="pt-1 text-xs font-mono text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    {{ exp.stack }}
                  </p>
                }
              </div>

              <!-- Right Column: Impact & Interactive Project Breakdown -->
              <div class="lg:col-span-8 space-y-6">
                <ul class="space-y-3 text-sm sm:text-[15px] text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  @for (point of (i18n.lang() === 'vi' ? exp.summaryVi : exp.summaryEn); track point) {
                    <li class="flex items-start gap-3">
                      <span class="mt-2 h-1 w-1 rounded-full bg-zinc-400 dark:bg-zinc-500 shrink-0" aria-hidden="true"></span>
                      <span>{{ point }}</span>
                    </li>
                  }
                </ul>

                <!-- Interactive Sub-Project Selector (for GMO-Z.com RUNSYSTEM) -->
                @if (exp.subProjects && exp.subProjects.length > 0) {
                  <div class="pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80 space-y-4">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <p class="text-xs font-mono font-medium text-zinc-500 dark:text-zinc-400">
                        {{ i18n.t().experience.keyProjectsLabel }}
                      </p>
                      <span class="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-500">
                        {{ exp.subProjects.length }} {{ i18n.lang() === 'vi' ? 'dự án' : 'projects' }}
                      </span>
                    </div>

                    <!-- Segmented Project Tabs -->
                    <div
                      class="flex items-center gap-1.5 overflow-x-auto no-scrollbar touch-scroll p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                      role="tablist"
                    >
                      @for (sub of exp.subProjects; track sub.id) {
                        <button
                          type="button"
                          role="tab"
                          [attr.aria-selected]="activeSubProjectId() === sub.id"
                          (click)="activeSubProjectId.set(sub.id)"
                          [class]="'px-3 py-2 min-h-[38px] rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ' + subTabClass(sub.id)"
                        >
                          {{ sub.name }}
                        </button>
                      }
                    </div>

                    <!-- Active Sub-Project Detail Surface (Single Elevation) -->
                    @if (activeSubProject(); as project) {
                      <div class="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 space-y-3">
                        <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                          <div class="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                            <h4 class="text-base font-bold text-zinc-950 dark:text-zinc-50">
                              {{ project.name }}
                            </h4>
                            @if (project.badgeVi) {
                              <span class="text-xs font-mono text-blue-600 dark:text-sky-400">
                                {{ i18n.lang() === 'vi' ? project.badgeVi : project.badgeEn }}
                              </span>
                            }
                          </div>
                          <span class="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400 shrink-0">
                            {{ project.period }}
                          </span>
                        </div>

                        <p class="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                          {{ project.stack }}
                        </p>

                        <ul class="space-y-2 pt-1 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                          @for (bullet of (i18n.lang() === 'vi' ? project.highlightsVi : project.highlightsEn); track bullet) {
                            <li class="flex items-start gap-2.5">
                              <span class="mt-2 h-1 w-1 rounded-full bg-blue-600 dark:bg-sky-400 shrink-0" aria-hidden="true"></span>
                              <span>{{ bullet }}</span>
                            </li>
                          }
                        </ul>
                      </div>
                    }
                  </div>
                }
              </div>
            </article>
          }
        </div>

        <!-- Education Row -->
        <div
          appScrollReveal
          [delay]="120"
          class="mt-10 pt-8 border-t border-zinc-200 dark:border-zinc-800/80 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-baseline"
        >
          <div class="lg:col-span-4">
            <p class="text-xs font-mono font-medium text-blue-600 dark:text-sky-400">
              {{ i18n.t().experience.educationTitle }}
            </p>
            <p class="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400 mt-1">
              {{ data.education.period }}
            </p>
          </div>
          <div class="lg:col-span-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <h3 class="text-base sm:text-lg font-bold text-zinc-950 dark:text-zinc-50">
              {{ i18n.lang() === 'vi' ? data.education.degreeVi : data.education.degreeEn }}
            </h3>
            <p class="text-sm text-zinc-600 dark:text-zinc-400">
              {{ i18n.lang() === 'vi' ? data.education.institutionVi : data.education.institutionEn }}
            </p>
          </div>
        </div>

      </div>
    </section>
  `,
})
export class Experience {
  readonly data = inject(PortfolioData);
  readonly i18n = inject(Translation);
  readonly activeSubProjectId = signal<string>('ekyc-sdk');

  readonly activeSubProject = computed<SubProject | undefined>(() => {
    const gmo = this.data.experiences.find((e) => e.id === 'gmo-runsystem');
    return gmo?.subProjects?.find((p) => p.id === this.activeSubProjectId()) ?? gmo?.subProjects?.[0];
  });

  subTabClass(id: string): string {
    if (this.activeSubProjectId() === id) {
      return 'bg-white text-zinc-950 shadow-xs border border-zinc-200 dark:bg-zinc-800 dark:text-zinc-50 dark:border-zinc-700 font-semibold';
    }
    return 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200 border border-transparent';
  }
}
