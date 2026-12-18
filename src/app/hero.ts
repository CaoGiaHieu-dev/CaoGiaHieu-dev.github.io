import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { PortfolioData } from './portfolio-data';
import { Translation } from './translation';

@Component({
  selector: 'app-hero',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="pt-28 pb-16 sm:pt-36 sm:pb-20 border-b border-zinc-200 dark:border-zinc-800/80 relative">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 space-y-12 sm:space-y-16">

        <!-- Asymmetric Split Hero (Zero-latency visibility) -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">

          <!-- Left Column: Typographic Hierarchy -->
          <div class="lg:col-span-7 flex flex-col justify-between gap-6">
            <div class="space-y-5">
              <p class="text-xs sm:text-sm font-mono text-blue-600 dark:text-sky-400 font-medium">
                {{ i18n.t().hero.kicker }}
              </p>

              <h1 class="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 leading-[1.12] max-w-2xl">
                {{ i18n.t().hero.headline }}
              </h1>

              <p class="text-base text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-2xl">
                {{ i18n.t().hero.summary }}
              </p>
            </div>

            <!-- Action Row (1 Primary CTA + Clean Secondary Controls) -->
            <div class="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#experience"
                class="px-5 py-3 min-h-[44px] rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-zinc-950 text-sm font-semibold transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <span>{{ i18n.t().hero.ctaExperience }}</span>
                <mat-icon class="text-base leading-none">arrow_forward</mat-icon>
              </a>

              <a
                [href]="data.profile.cvUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="px-5 py-3 min-h-[44px] rounded-xl bg-white hover:bg-zinc-100 dark:bg-[#111114] dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 text-sm font-semibold transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <mat-icon class="text-base leading-none text-zinc-500 dark:text-zinc-400">description</mat-icon>
                <span>{{ i18n.t().hero.ctaCv }}</span>
              </a>

              <a
                href="#contact"
                class="px-4 py-3 min-h-[44px] rounded-xl text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-50 text-sm font-medium transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <span>{{ i18n.t().hero.ctaContact }}</span>
              </a>
            </div>
          </div>

          <!-- Right Column: Engineering Profile Dossier Card (Matching Split Height) -->
          <aside class="lg:col-span-5">
            <div class="h-full p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between gap-6">
              <div class="space-y-5">
                <div class="flex items-baseline justify-between gap-2 pb-4 border-b border-zinc-100 dark:border-zinc-800/80">
                  <span class="text-xs font-mono font-semibold text-zinc-950 dark:text-zinc-100">
                    {{ i18n.t().hero.dossierTitle }}
                  </span>
                  <span class="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    @{{ data.profile.handle }}
                  </span>
                </div>

                <dl class="space-y-4 text-sm">
                  <div>
                    <dt class="text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-0.5">
                      {{ i18n.t().hero.dossierCurrent }}
                    </dt>
                    <dd class="font-semibold text-zinc-950 dark:text-zinc-100">
                      {{ data.profile.currentCompany }}
                      <span class="font-normal text-zinc-500 dark:text-zinc-400">
                        · {{ i18n.lang() === 'vi' ? data.profile.currentRoleVi : data.profile.currentRoleEn }}
                      </span>
                    </dd>
                  </div>

                  <div>
                    <dt class="text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-0.5">
                      {{ i18n.t().hero.dossierFocus }}
                    </dt>
                    <dd class="text-zinc-800 dark:text-zinc-200 leading-snug">
                      {{ i18n.t().hero.dossierFocusValue }}
                    </dd>
                  </div>

                  <div>
                    <dt class="text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-0.5">
                      {{ i18n.t().hero.dossierOpenSource }}
                    </dt>
                    <dd class="text-zinc-800 dark:text-zinc-200 leading-snug">
                      {{ i18n.t().hero.dossierOpenSourceValue }}
                    </dd>
                  </div>

                  <div>
                    <dt class="text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-0.5">
                      {{ i18n.t().hero.dossierEducation }}
                    </dt>
                    <dd class="text-zinc-800 dark:text-zinc-200">
                      {{ i18n.lang() === 'vi' ? data.education.degreeVi : data.education.degreeEn }}
                      <span class="text-zinc-500 dark:text-zinc-400">
                        · {{ i18n.lang() === 'vi' ? 'ĐH Tôn Đức Thắng' : data.education.institutionEn }} ({{ data.education.period }})
                      </span>
                    </dd>
                  </div>
                </dl>
              </div>

              <!-- Direct External Links -->
              <div class="pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between gap-4 text-xs font-mono">
                <a
                  [href]="data.profile.github"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-sky-400 transition-colors inline-flex items-center gap-1"
                >
                  <span>github.com/CaoGiaHieu-dev</span>
                  <mat-icon class="text-xs leading-none">open_in_new</mat-icon>
                </a>
                <span class="text-zinc-500 dark:text-zinc-400 truncate">
                  {{ i18n.lang() === 'vi' ? 'TP. HCM (UTC+7)' : 'HCMC (UTC+7)' }}
                </span>
              </div>
            </div>
          </aside>

        </div>

        <!-- Full-Width 4-Column Quantitative Proof Strip (Below Hero Split) -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-8 border-t border-zinc-200 dark:border-zinc-800/80">
          @for (metric of data.metrics; track metric.value) {
            <div class="space-y-1">
              <div class="text-2xl sm:text-3xl font-bold font-mono tabular-nums tracking-tight text-zinc-950 dark:text-zinc-50">
                {{ metric.value }}
              </div>
              <div class="text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                {{ i18n.lang() === 'vi' ? metric.labelVi : metric.labelEn }}
              </div>
              <div class="text-xs text-zinc-500 dark:text-zinc-400 leading-snug">
                {{ i18n.lang() === 'vi' ? metric.contextVi : metric.contextEn }}
              </div>
            </div>
          }
        </div>

      </div>
    </section>
  `,
})
export class Hero {
  readonly data = inject(PortfolioData);
  readonly i18n = inject(Translation);
}
