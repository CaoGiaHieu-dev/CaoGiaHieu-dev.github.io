import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { PortfolioData, SelectedProject } from './portfolio-data';
import { Translation } from './translation';
import { ScrollRevealDirective } from './scroll-reveal';

@Component({
  selector: 'app-projects',
  imports: [MatIconModule, ScrollRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="projects"
      class="py-16 sm:py-20 md:py-24 border-b border-zinc-200 dark:border-zinc-800/80 scroll-mt-20"
    >
      <div class="max-w-6xl mx-auto px-4 sm:px-6">

        <!-- Section Header + Filter Controls -->
        <div appScrollReveal class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div class="max-w-2xl">
            <p class="text-xs font-mono font-medium text-blue-600 dark:text-sky-400 mb-2">
              {{ i18n.t().projects.kicker }}
            </p>
            <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              {{ i18n.t().projects.title }}
            </h2>
            <p class="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {{ i18n.t().projects.subtitle }}
            </p>
          </div>

          <!-- Interactive Category Filter -->
          <div class="inline-flex items-center gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 self-start md:self-auto shrink-0">
            <button
              type="button"
              (click)="activeFilter.set('all')"
              [class]="'px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ' + filterClass('all')"
            >
              {{ i18n.t().projects.filterAll }}
            </button>
            <button
              type="button"
              (click)="activeFilter.set('flutter')"
              [class]="'px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ' + filterClass('flutter')"
            >
              {{ i18n.t().projects.filterFlutter }}
            </button>
            <button
              type="button"
              (click)="activeFilter.set('ai-personal')"
              [class]="'px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ' + filterClass('ai-personal')"
            >
              {{ i18n.t().projects.filterAiPersonal }}
            </button>
          </div>
        </div>

        <!-- Projects Grid (2-Column Editorial Bento) -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          @for (project of filteredProjects(); track project.id; let i = $index) {
            <article
              appScrollReveal
              [delay]="i * 70"
              class="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors flex flex-col justify-between gap-6"
            >
              <div class="space-y-3">
                <!-- Clean unboxed metadata row -->
                <div class="flex items-center justify-between gap-3 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  <span class="truncate">{{ i18n.lang() === 'vi' ? project.roleTagVi : project.roleTagEn }}</span>
                  <span class="tabular-nums shrink-0">{{ i18n.lang() === 'vi' ? project.periodVi : project.periodEn }}</span>
                </div>

                <!-- Title -->
                <h3 class="text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {{ project.name }}
                </h3>

                <!-- Highlights -->
                <ul class="space-y-2 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  @for (point of (i18n.lang() === 'vi' ? project.highlightsVi : project.highlightsEn); track point) {
                    <li class="flex items-start gap-2.5">
                      <span class="mt-2 h-1 w-1 rounded-full bg-zinc-400 dark:bg-zinc-500 shrink-0" aria-hidden="true"></span>
                      <span>{{ point }}</span>
                    </li>
                  }
                </ul>
              </div>

              <!-- Footer: Stack + Optional Live Link -->
              <div class="pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-3">
                <span class="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  {{ project.stack }}
                </span>

                @if (project.liveUrl) {
                  <a
                    [href]="project.liveUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1 text-xs font-mono font-semibold text-blue-600 dark:text-sky-400 hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>{{ project.liveLabel || i18n.t().projects.visitLive }}</span>
                    <mat-icon class="text-xs leading-none">open_in_new</mat-icon>
                  </a>
                }
              </div>
            </article>
          }
        </div>

      </div>
    </section>
  `,
})
export class Projects {
  readonly data = inject(PortfolioData);
  readonly i18n = inject(Translation);
  readonly activeFilter = signal<'all' | 'flutter' | 'ai-personal'>('all');

  readonly filteredProjects = computed<SelectedProject[]>(() => {
    const f = this.activeFilter();
    if (f === 'all') return this.data.selectedProjects;
    return this.data.selectedProjects.filter((p) => p.category === f);
  });

  filterClass(filter: 'all' | 'flutter' | 'ai-personal'): string {
    if (this.activeFilter() === filter) {
      return 'bg-white text-zinc-950 shadow-xs border border-zinc-200 dark:bg-zinc-800 dark:text-zinc-50 dark:border-zinc-700 font-semibold';
    }
    return 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200 border border-transparent';
  }
}
