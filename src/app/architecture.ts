import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { PortfolioData } from './portfolio-data';
import { Translation } from './translation';
import { ScrollRevealDirective } from './scroll-reveal';

@Component({
  selector: 'app-architecture',
  imports: [MatIconModule, ScrollRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div appScrollReveal class="pt-12 mt-12 border-t border-zinc-200 dark:border-zinc-800/80">

      <!-- Subsection Header -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div class="max-w-2xl space-y-1.5">
          <p class="text-xs font-mono font-medium text-blue-600 dark:text-sky-400">
            {{ i18n.t().architecture.kicker }}
          </p>
          <h3 class="text-xl sm:text-2xl font-bold font-mono tracking-tight text-zinc-950 dark:text-zinc-50">
            {{ data.monorepoArchitecture.name }}
          </h3>
          <p class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {{ i18n.lang() === 'vi' ? data.monorepoArchitecture.taglineVi : data.monorepoArchitecture.taglineEn }}
          </p>
        </div>

        <a
          [href]="data.monorepoArchitecture.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="px-4 py-2.5 min-h-[42px] rounded-xl bg-white hover:bg-zinc-100 dark:bg-[#111114] dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 text-xs font-mono font-semibold text-zinc-900 dark:text-zinc-100 transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 self-start md:self-auto"
        >
          <span>{{ i18n.t().architecture.viewRepo }}</span>
          <mat-icon class="text-xs leading-none text-zinc-500">open_in_new</mat-icon>
        </a>
      </div>

      <!-- Interactive Blueprint Explorer -->
      <div class="rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 overflow-hidden">

        <!-- Explorer Header & Mode Tabs -->
        <div class="px-4 sm:px-5 py-3 bg-zinc-50 dark:bg-zinc-900/70 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
          <div class="text-xs font-mono text-zinc-500 dark:text-zinc-400">
            6-Platform Clean Architecture · Dart Native Pub Workspaces · MVVM + Provider &amp; BLoC
          </div>

          <div class="flex items-center gap-1 p-1 rounded-lg bg-zinc-200/70 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 overflow-x-auto no-scrollbar">
            <button
              type="button"
              (click)="activeView.set('layers')"
              [class]="'px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ' + tabBtnClass('layers')"
            >
              {{ i18n.t().architecture.tabLayers }}
            </button>
            <button
              type="button"
              (click)="activeView.set('tree')"
              [class]="'px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ' + tabBtnClass('tree')"
            >
              {{ i18n.t().architecture.tabTree }}
            </button>
            <button
              type="button"
              (click)="activeView.set('tools')"
              [class]="'px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ' + tabBtnClass('tools')"
            >
              {{ i18n.t().architecture.tabTools }}
            </button>
          </div>
        </div>

        <!-- View 1: 5-Tier C4 Architecture -->
        @if (activeView() === 'layers') {
          <div class="p-5 sm:p-6">
            <p class="text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-4">
              {{ i18n.t().architecture.layersHeading }}
            </p>
            <div class="divide-y divide-zinc-100 dark:divide-zinc-800/80">
              @for (layer of data.monorepoArchitecture.layers; track layer.name) {
                <div class="py-4 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6">
                  <div class="lg:col-span-4 space-y-0.5">
                    <div class="text-sm font-bold text-zinc-950 dark:text-zinc-50">
                      {{ layer.name }}
                    </div>
                    <div class="text-xs font-mono text-blue-600 dark:text-sky-400">
                      {{ layer.path }}
                    </div>
                  </div>
                  <div class="lg:col-span-8 space-y-1.5">
                    <p class="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {{ i18n.lang() === 'vi' ? layer.detailsVi : layer.detailsEn }}
                    </p>
                    <p class="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      @for (pkg of layer.packages; track pkg; let last = $last) {
                        <span>{{ pkg }}</span>
                        @if (!last) {
                          <span class="mx-1.5 text-zinc-300 dark:text-zinc-600" aria-hidden="true">·</span>
                        }
                      }
                    </p>
                  </div>
                </div>
              }
            </div>
          </div>
        }

        <!-- View 2: Physical Folder Tree -->
        @if (activeView() === 'tree') {
          <div class="p-5 sm:p-6 bg-zinc-950 text-zinc-200 overflow-x-auto touch-scroll">
            <p class="text-xs font-mono text-zinc-400 mb-3">
              {{ i18n.t().architecture.treeHeading }}
            </p>
            <pre class="font-mono text-xs leading-relaxed whitespace-pre text-sky-200"><code>{{ data.monorepoArchitecture.structureTree }}</code></pre>
          </div>
        }

        <!-- View 3: Developer CLI Suite -->
        @if (activeView() === 'tools') {
          <div class="p-5 sm:p-6">
            <p class="text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-4">
              {{ i18n.t().architecture.toolsHeading }}
            </p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
              @for (tool of data.monorepoArchitecture.tools; track tool.name) {
                <div class="pb-4 border-b border-zinc-100 dark:border-zinc-800/80 space-y-1.5">
                  <div class="flex items-baseline justify-between gap-2">
                    <h4 class="text-sm font-bold text-zinc-950 dark:text-zinc-50">
                      {{ tool.name }}
                    </h4>
                    <span class="text-xs font-mono text-zinc-500 dark:text-zinc-400 shrink-0">
                      {{ tool.scope }}
                    </span>
                  </div>
                  <p class="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {{ i18n.lang() === 'vi' ? tool.descVi : tool.descEn }}
                  </p>
                  <p class="pt-1 font-mono text-xs text-blue-600 dark:text-sky-400 select-all truncate">
                    <code>{{ tool.command }}</code>
                  </p>
                </div>
              }
            </div>
          </div>
        }

      </div>
    </div>
  `,
})
export class Architecture {
  readonly data = inject(PortfolioData);
  readonly i18n = inject(Translation);
  readonly activeView = signal<'layers' | 'tree' | 'tools'>('layers');

  tabBtnClass(view: 'layers' | 'tree' | 'tools'): string {
    if (this.activeView() === view) {
      return 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50 font-semibold';
    }
    return 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100';
  }
}
