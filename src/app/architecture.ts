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
    <div appScrollReveal class="mt-8 rounded-2xl bg-white dark:bg-[#141418] border border-stone-200/90 dark:border-zinc-800 overflow-hidden">

      <!-- Header Strip -->
      <div class="px-5 sm:px-6 py-5 border-b border-stone-200/90 dark:border-zinc-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div class="space-y-1 max-w-2xl">
          <div class="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <h4 class="font-display font-mono text-lg sm:text-xl font-bold text-stone-950 dark:text-stone-50">
              {{ data.monorepoArchitecture.name }}
            </h4>
            <span class="text-xs font-mono text-blue-700 dark:text-sky-400">
              6-Platform Clean Architecture · Dart Pub Workspaces
            </span>
          </div>
          <p class="text-sm text-stone-600 dark:text-zinc-400 leading-relaxed">
            {{ i18n.lang() === 'vi' ? data.monorepoArchitecture.taglineVi : data.monorepoArchitecture.taglineEn }}
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-3 shrink-0">
          <!-- Mode Switcher -->
          <div class="inline-flex items-center gap-1 p-1 rounded-xl bg-stone-200/75 dark:bg-zinc-950 border border-stone-300/80 dark:border-zinc-800">
            <button
              type="button"
              (click)="activeView.set('layers')"
              [class]="'px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ' + tabBtnClass('layers')"
            >
              {{ i18n.t().architecture.tabLayers }}
            </button>
            <button
              type="button"
              (click)="activeView.set('tree')"
              [class]="'px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ' + tabBtnClass('tree')"
            >
              {{ i18n.t().architecture.tabTree }}
            </button>
            <button
              type="button"
              (click)="activeView.set('tools')"
              [class]="'px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ' + tabBtnClass('tools')"
            >
              {{ i18n.t().architecture.tabTools }}
            </button>
          </div>

          <a
            [href]="data.monorepoArchitecture.githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="px-3.5 py-2 min-h-[38px] rounded-xl bg-stone-950 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-stone-50 dark:text-stone-950 text-xs font-mono font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <span>{{ i18n.t().architecture.viewRepo }}</span>
            <mat-icon class="text-xs leading-none">open_in_new</mat-icon>
          </a>
        </div>
      </div>

      <!-- View 1: 5-Tier Clean Architecture Layers -->
      @if (activeView() === 'layers') {
        <div class="p-5 sm:p-6 divide-y divide-stone-200/80 dark:divide-zinc-800/80">
          @for (layer of data.monorepoArchitecture.layers; track layer.name) {
            <div class="py-4 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6">
              <div class="lg:col-span-4 space-y-0.5">
                <div class="font-display text-sm font-bold text-stone-950 dark:text-stone-50">
                  {{ layer.name }}
                </div>
                <div class="text-xs font-mono text-blue-700 dark:text-sky-400">
                  {{ layer.path }}
                </div>
              </div>
              <div class="lg:col-span-8 space-y-1.5">
                <p class="text-sm text-stone-700 dark:text-zinc-300 leading-relaxed">
                  {{ i18n.lang() === 'vi' ? layer.detailsVi : layer.detailsEn }}
                </p>
                <p class="text-xs font-mono text-stone-500 dark:text-zinc-400">
                  @for (pkg of layer.packages; track pkg; let last = $last) {
                    <span>{{ pkg }}</span>
                    @if (!last) {
                      <span class="mx-1.5 text-stone-300 dark:text-zinc-600" aria-hidden="true">·</span>
                    }
                  }
                </p>
              </div>
            </div>
          }
        </div>
      }

      <!-- View 2: Physical Folder Tree -->
      @if (activeView() === 'tree') {
        <div class="p-5 sm:p-6 bg-[#111115] text-zinc-200 overflow-x-auto touch-scroll">
          <pre class="font-mono text-xs leading-relaxed whitespace-pre text-sky-200"><code>{{ data.monorepoArchitecture.structureTree }}</code></pre>
        </div>
      }

      <!-- View 3: Developer CLI Suite -->
      @if (activeView() === 'tools') {
        <div class="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
          @for (tool of data.monorepoArchitecture.tools; track tool.name) {
            <div class="pb-4 border-b border-stone-200/80 dark:border-zinc-800/80 space-y-1.5">
              <div class="flex items-baseline justify-between gap-2">
                <h5 class="font-display text-sm font-bold text-stone-950 dark:text-stone-50">
                  {{ tool.name }}
                </h5>
                <span class="text-xs font-mono text-stone-500 dark:text-zinc-400 shrink-0">
                  {{ tool.scope }}
                </span>
              </div>
              <p class="text-xs sm:text-sm text-stone-600 dark:text-zinc-400 leading-relaxed">
                {{ i18n.lang() === 'vi' ? tool.descVi : tool.descEn }}
              </p>
              <p class="pt-1 font-mono text-xs text-blue-700 dark:text-sky-400 select-all truncate">
                <code>{{ tool.command }}</code>
              </p>
            </div>
          }
        </div>
      }

    </div>
  `,
})
export class Architecture {
  readonly data = inject(PortfolioData);
  readonly i18n = inject(Translation);
  readonly activeView = signal<'layers' | 'tree' | 'tools'>('layers');

  tabBtnClass(view: 'layers' | 'tree' | 'tools'): string {
    if (this.activeView() === view) {
      return 'bg-white text-stone-950 shadow-xs border border-stone-300 dark:bg-zinc-800 dark:text-stone-50 dark:border-zinc-700 font-semibold';
    }
    return 'text-stone-600 dark:text-zinc-400 hover:text-stone-950 dark:hover:text-stone-100 border border-transparent';
  }
}
