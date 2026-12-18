import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { PortfolioData, SkillGroup } from './portfolio-data';
import { Translation } from './translation';
import { ScrollRevealDirective } from './scroll-reveal';

@Component({
  selector: 'app-skills',
  imports: [ScrollRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="skills"
      class="py-14 sm:py-20 border-b border-stone-300/80 dark:border-zinc-800/90 scroll-mt-20"
    >
      <div class="max-w-6xl mx-auto px-4 sm:px-6">

        <!-- Editorial Section Rule Header -->
        <div appScrollReveal class="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-stone-900 dark:border-stone-200">
          <div class="space-y-1">
            <h2 class="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-stone-950 dark:text-stone-50">
              {{ i18n.t().skills.title }}
            </h2>
          </div>

          <!-- Interactive Filter Tabs -->
          <div class="flex items-center gap-1 overflow-x-auto no-scrollbar touch-scroll p-1 rounded-xl bg-stone-200/75 dark:bg-zinc-900 border border-stone-300/80 dark:border-zinc-800 max-w-full">
            <button
              type="button"
              (click)="selectedGroup.set('all')"
              [class]="'px-3 py-1.5 min-h-[34px] rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ' + filterClass('all')"
            >
              {{ i18n.t().skills.allCategories }}
            </button>
            @for (group of data.skillGroups; track group.id) {
              <button
                type="button"
                (click)="selectedGroup.set(group.id)"
                [class]="'px-3 py-1.5 min-h-[34px] rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ' + filterClass(group.id)"
              >
                {{ i18n.lang() === 'vi' ? group.titleVi : group.titleEn }}
              </button>
            }
          </div>
        </div>

        <!-- Crisp 2-Column Editorial Specification Ledger (Faithful to CV PDF) -->
        <div class="divide-y divide-stone-300/80 dark:divide-zinc-800/90">
          @for (group of visibleGroups(); track group.id; let i = $index) {
            <div
              appScrollReveal
              [delay]="i * 40"
              class="py-5 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-8 items-baseline hover:bg-white/60 dark:hover:bg-zinc-900/40 -mx-3 px-3 rounded-xl transition-colors"
            >
              <h3 class="md:col-span-4 font-display text-sm sm:text-base font-bold text-stone-950 dark:text-stone-100">
                {{ i18n.lang() === 'vi' ? group.titleVi : group.titleEn }}
              </h3>

              <p class="md:col-span-8 text-sm sm:text-[15px] text-stone-700 dark:text-zinc-300 leading-relaxed">
                @for (item of group.items; track item; let last = $last) {
                  <span class="font-medium text-stone-900 dark:text-zinc-200">{{ item }}</span>
                  @if (!last) {
                    <span class="mx-2 text-stone-400 dark:text-zinc-600" aria-hidden="true">·</span>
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
  readonly selectedGroup = signal<string>('all');

  readonly visibleGroups = computed<SkillGroup[]>(() => {
    const id = this.selectedGroup();
    if (id === 'all') return this.data.skillGroups;
    return this.data.skillGroups.filter((g) => g.id === id);
  });

  filterClass(id: string): string {
    if (this.selectedGroup() === id) {
      return 'bg-white text-stone-950 shadow-xs border border-stone-300 dark:bg-zinc-800 dark:text-stone-50 dark:border-zinc-700 font-semibold';
    }
    return 'text-stone-600 dark:text-zinc-400 hover:text-stone-950 dark:hover:text-stone-100 border border-transparent';
  }
}
