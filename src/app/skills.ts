import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PortfolioData } from './portfolio-data';
import { Translation } from './translation';
import { ScrollRevealDirective } from './scroll-reveal';

@Component({
  selector: 'app-skills',
  imports: [ScrollRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="skills"
      class="py-16 sm:py-20 md:py-24 border-b border-zinc-200 dark:border-zinc-800/80 scroll-mt-20"
    >
      <div class="max-w-6xl mx-auto px-4 sm:px-6">

        <!-- Section Header -->
        <div appScrollReveal class="max-w-2xl mb-12 sm:mb-14">
          <p class="text-xs font-mono font-medium text-blue-600 dark:text-sky-400 mb-2">
            {{ i18n.t().skills.kicker }}
          </p>
          <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            {{ i18n.t().skills.title }}
          </h2>
          <p class="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {{ i18n.t().skills.subtitle }}
          </p>
        </div>

        <!-- Clean 6-Domain Hairline Matrix (Zero Pill Clutter) -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (group of data.skillGroups; track group.id; let i = $index) {
            <div
              appScrollReveal
              [delay]="i * 55"
              class="p-6 rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 flex flex-col gap-3"
            >
              <div class="flex items-baseline justify-between gap-2 pb-3 border-b border-zinc-100 dark:border-zinc-800/80">
                <h3 class="text-sm font-bold text-zinc-950 dark:text-zinc-50 tracking-tight">
                  {{ i18n.lang() === 'vi' ? group.titleVi : group.titleEn }}
                </h3>
                <span class="text-xs font-mono tabular-nums text-zinc-400 dark:text-zinc-500">
                  0{{ i + 1 }}
                </span>
              </div>

              <p class="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                @for (item of group.items; track item; let last = $last) {
                  <span>{{ item }}</span>
                  @if (!last) {
                    <span class="text-zinc-300 dark:text-zinc-600 mx-1.5" aria-hidden="true">·</span>
                  }
                }
              </p>
            </div>
          }
        </div>

      </div>
    </section>
  `,
})
export class Skills {
  readonly data = inject(PortfolioData);
  readonly i18n = inject(Translation);
}
