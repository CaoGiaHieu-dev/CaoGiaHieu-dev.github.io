import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Header } from './header';
import { Hero } from './hero';
import { Skills } from './skills';
import { Experience } from './experience';
import { Projects } from './projects';
import { Packages } from './packages';
import { Contact } from './contact';
import { Footer } from './footer';
import { MobileNav } from './mobile-nav';
import { Theme } from './theme';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [
    Header,
    Hero,
    Skills,
    Experience,
    Projects,
    Packages,
    Contact,
    Footer,
    MobileNav,
  ],
  template: `
    <div class="min-h-screen bg-[#f6f5f0] dark:bg-[#0c0c0e] text-stone-950 dark:text-stone-50 selection:bg-blue-600/20 selection:text-blue-900 dark:selection:bg-sky-500/30 dark:selection:text-sky-100 relative overflow-x-hidden transition-colors duration-200 editorial-surface">

      <!-- Main Content Flow matching CV PDF order -->
      <div class="relative z-10 flex flex-col min-h-screen">
        <app-header></app-header>

        <main class="flex-1">
          <app-hero></app-hero>
          <app-skills></app-skills>
          <app-experience></app-experience>
          <app-projects></app-projects>
          <app-packages></app-packages>
          <app-contact></app-contact>
        </main>

        <app-footer></app-footer>
      </div>

      <!-- Mobile Bottom Navigation -->
      <app-mobile-nav></app-mobile-nav>
    </div>
  `,
})
export class App {
  readonly theme = inject(Theme);
}
