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
      class="py-14 sm:py-20 border-b border-stone-300/80 dark:border-zinc-800/90 scroll-mt-20"
    >
      <div class="max-w-6xl mx-auto px-4 sm:px-6">

        <!-- Editorial Section Rule Header + Category Filter -->
        <div appScrollReveal class="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-stone-900 dark:border-stone-200 mb-10">
          <div class="space-y-1">
            <h2 class="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-stone-950 dark:text-stone-50">
              {{ i18n.t().projects.title }}
            </h2>
          </div>

          <div class="inline-flex items-center gap-1 p-1 rounded-xl bg-stone-200/75 dark:bg-zinc-900 border border-stone-300/80 dark:border-zinc-800 self-start md:self-auto shrink-0">
            <button
              type="button"
              (click)="activeFilter.set('all')"
              [class]="'px-3 py-1.5 min-h-[34px] rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ' + filterClass('all')"
            >
              {{ i18n.t().projects.filterAll }}
            </button>
            <button
              type="button"
              (click)="activeFilter.set('flutter')"
              [class]="'px-3 py-1.5 min-h-[34px] rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ' + filterClass('flutter')"
            >
              {{ i18n.t().projects.filterFlutter }}
            </button>
            <button
              type="button"
              (click)="activeFilter.set('ai-personal')"
              [class]="'px-3 py-1.5 min-h-[34px] rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ' + filterClass('ai-personal')"
            >
              {{ i18n.t().projects.filterAiPersonal }}
            </button>
          </div>
        </div>

        <!-- Visual Bento Showcase Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          @for (project of filteredProjects(); track project.id; let i = $index) {
            <article
              appScrollReveal
              [delay]="i * 60"
              class="rounded-2xl bg-white dark:bg-[#141418] border border-stone-200/90 dark:border-zinc-800 hover:border-stone-400 dark:hover:border-zinc-600 transition-colors overflow-hidden flex flex-col justify-between"
            >
              <div>
                <!-- Custom Domain-Authentic Visual Banner per Project -->
                @if (project.visualTheme === 'game') {
                  <div class="relative h-40 px-6 py-5 bg-gradient-to-br from-[#23120e] via-[#341811] to-[#171210] border-b border-stone-200/80 dark:border-zinc-800 overflow-hidden flex flex-col justify-between">
                    <svg class="absolute right-0 top-0 h-full w-64 opacity-25 pointer-events-none" viewBox="0 0 260 160" fill="none" aria-hidden="true">
                      <circle cx="200" cy="80" r="64" stroke="#F59E0B" stroke-width="1.5" />
                      <circle cx="200" cy="80" r="42" stroke="#FB923C" stroke-width="1" stroke-dasharray="4 4" />
                      <path d="M168 80H232M200 48V112" stroke="#F59E0B" stroke-width="1" />
                      <path d="M135 28L165 80L135 132" stroke="#FDE68A" stroke-width="1" opacity="0.6" />
                    </svg>
                    <div class="relative flex items-center justify-between text-xs font-mono text-amber-300/90">
                      <span>{{ project.badge }}</span>
                      <span class="tabular-nums text-amber-200/80">{{ i18n.lang() === 'vi' ? project.periodVi : project.periodEn }}</span>
                    </div>
                    <div class="relative flex items-end justify-between gap-4">
                      <div>
                        <div class="font-display text-xl sm:text-2xl font-extrabold text-amber-50 tracking-tight">
                          {{ project.name }}
                        </div>
                        <div class="text-xs font-mono text-amber-200/75 mt-0.5">
                          Three Kingdoms Co-op Action · Browser Game
                        </div>
                      </div>
                      @if (project.liveUrl) {
                        <a
                          [href]="project.liveUrl"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="px-3.5 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-mono font-bold transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                        >
                          <span>{{ project.liveLabel }}</span>
                          <mat-icon class="text-xs leading-none">open_in_new</mat-icon>
                        </a>
                      }
                    </div>
                  </div>
                } @else if (project.visualTheme === 'multiplatform') {
                  <div class="relative h-40 px-6 py-5 bg-gradient-to-br from-[#0f172a] via-[#172554] to-[#0f172a] border-b border-stone-200/80 dark:border-zinc-800 overflow-hidden flex flex-col justify-between">
                    <div class="relative flex items-center justify-between text-xs font-mono text-sky-300/90">
                      <span>4-Platform Flutter · 90%+ Shared</span>
                      <span class="tabular-nums text-sky-200/80">{{ i18n.lang() === 'vi' ? project.periodVi : project.periodEn }}</span>
                    </div>
                    <!-- Minimal 4-device wireframe silhouette -->
                    <div class="relative flex items-end justify-between gap-4">
                      <div>
                        <div class="font-display text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                          Sayyo
                        </div>
                        <div class="text-xs font-mono text-sky-200/80 mt-0.5">
                          iOS · Android · Web · Desktop · Offline-First
                        </div>
                      </div>
                      <div class="hidden sm:flex items-end gap-1.5 opacity-80" aria-hidden="true">
                        <div class="w-4 h-7 rounded border border-sky-300/60 bg-sky-400/15"></div>
                        <div class="w-5 h-8 rounded border border-sky-300/70 bg-sky-400/15"></div>
                        <div class="w-11 h-9 rounded border border-sky-300/80 bg-sky-400/15"></div>
                        <div class="w-14 h-10 rounded border border-sky-200/80 bg-sky-400/20"></div>
                      </div>
                    </div>
                  </div>
                } @else if (project.visualTheme === 'realtime') {
                  <div class="relative h-32 px-6 py-5 bg-gradient-to-br from-[#141418] via-[#1c1d24] to-[#121318] border-b border-stone-200/80 dark:border-zinc-800 overflow-hidden flex flex-col justify-between">
                    <div class="flex items-center justify-between text-xs font-mono text-zinc-400">
                      <span>Multi-Window · SSO · Agora Chat</span>
                      <span class="tabular-nums">{{ i18n.lang() === 'vi' ? project.periodVi : project.periodEn }}</span>
                    </div>
                    <div class="font-display text-xl font-bold text-stone-50 tracking-tight">
                      {{ project.name }}
                    </div>
                  </div>
                } @else {
                  <div class="relative h-32 px-6 py-5 bg-gradient-to-br from-[#13191d] via-[#172229] to-[#121417] border-b border-stone-200/80 dark:border-zinc-800 overflow-hidden flex flex-col justify-between">
                    <div class="flex items-center justify-between text-xs font-mono text-teal-300/90">
                      <span>Agora Video · PubNub Chat · Payments</span>
                      <span class="tabular-nums text-zinc-400">{{ i18n.lang() === 'vi' ? project.periodVi : project.periodEn }}</span>
                    </div>
                    <div class="font-display text-xl font-bold text-stone-50 tracking-tight">
                      {{ project.name }}
                    </div>
                  </div>
                }

                <!-- Card Body -->
                <div class="p-6 space-y-4">
                  <h3 class="font-display text-lg font-bold text-stone-950 dark:text-stone-50 leading-snug">
                    {{ project.name }}
                  </h3>

                  <ul class="space-y-2.5 text-sm text-stone-700 dark:text-zinc-300 leading-relaxed">
                    @for (point of (i18n.lang() === 'vi' ? project.highlightsVi : project.highlightsEn); track point) {
                      <li class="flex items-start gap-2.5">
                        <span class="mt-2 h-1 w-1 rounded-full bg-stone-400 dark:bg-zinc-500 shrink-0" aria-hidden="true"></span>
                        <span>{{ point }}</span>
                      </li>
                    }
                  </ul>
                </div>
              </div>

              <!-- Footer Stack Line -->
              <div class="px-6 py-4 border-t border-stone-200/80 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-3">
                <span class="text-xs font-mono text-stone-500 dark:text-zinc-400">
                  {{ project.stack }}
                </span>

                @if (project.liveUrl) {
                  <a
                    [href]="project.liveUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1 text-xs font-mono font-semibold text-blue-700 dark:text-sky-400 hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>{{ i18n.t().projects.visitLive }}</span>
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
      return 'bg-white text-stone-950 shadow-xs border border-stone-300 dark:bg-zinc-800 dark:text-stone-50 dark:border-zinc-700 font-semibold';
    }
    return 'text-stone-600 dark:text-zinc-400 hover:text-stone-950 dark:hover:text-stone-100 border border-transparent';
  }
}
