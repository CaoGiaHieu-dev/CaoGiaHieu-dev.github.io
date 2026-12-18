import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PortfolioData } from './portfolio-data';
import { Translation } from './translation';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="border-t border-zinc-200 dark:border-zinc-800/80 bg-[#fafafb] dark:bg-[#09090b] pt-12 pb-[calc(5rem+env(safe-area-inset-bottom,0px))] md:pb-12 text-zinc-600 dark:text-zinc-400 text-xs">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">

        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pb-8 border-b border-zinc-200 dark:border-zinc-800/80">

          <!-- Identity -->
          <div class="sm:col-span-2 space-y-2.5">
            <div class="text-sm font-bold text-zinc-950 dark:text-zinc-50">
              {{ data.profile.name }}
            </div>
            <p class="text-xs text-zinc-600 dark:text-zinc-400 max-w-sm leading-relaxed">
              {{ i18n.t().footer.headline }}
            </p>
            <p class="text-xs font-mono text-zinc-500 dark:text-zinc-500">
              {{ i18n.t().footer.locationNote }}
            </p>
          </div>

          <!-- Sections -->
          <div>
            <div class="text-xs font-mono font-semibold text-zinc-900 dark:text-zinc-200 mb-3">
              {{ i18n.t().footer.sectionsTitle }}
            </div>
            <ul class="space-y-2">
              <li><a href="#experience" class="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors">{{ i18n.t().nav.experience }}</a></li>
              <li><a href="#projects" class="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors">{{ i18n.t().nav.projects }}</a></li>
              <li><a href="#opensource" class="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors">{{ i18n.t().nav.openSource }}</a></li>
              <li><a href="#skills" class="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors">{{ i18n.t().nav.skills }}</a></li>
              <li><a href="#contact" class="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors">{{ i18n.t().nav.contact }}</a></li>
            </ul>
          </div>

          <!-- Official Channels (GitHub, Facebook, Gmail + Google Search Console) -->
          <div>
            <div class="text-xs font-mono font-semibold text-zinc-900 dark:text-zinc-200 mb-3">
              {{ i18n.t().footer.channelsTitle }}
            </div>
            <ul class="space-y-2 font-mono">
              <li>
                <a
                  [href]="data.profile.github"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
                >
                  github.com/CaoGiaHieu-dev
                </a>
              </li>
              <li>
                <a
                  [href]="data.profile.facebook"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
                >
                  Facebook (Cao Gia Hiếu)
                </a>
              </li>
              <li>
                <a
                  [href]="'mailto:' + data.profile.email"
                  class="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
                >
                  {{ data.profile.email }}
                </a>
              </li>
              <li>
                <a
                  href="/googled27880656dcb38a8.html"
                  target="_blank"
                  class="text-emerald-700 dark:text-emerald-400 hover:underline transition-colors"
                >
                  {{ i18n.t().footer.googleVerified }}
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div class="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-zinc-500 dark:text-zinc-500">
          <div>&copy; 2026 {{ data.profile.name }}. {{ i18n.t().footer.rights }}</div>
          <a href="#" class="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors">
            {{ i18n.t().footer.backToTop }} ↑
          </a>
        </div>

      </div>
    </footer>
  `,
})
export class Footer {
  readonly data = inject(PortfolioData);
  readonly i18n = inject(Translation);
}
