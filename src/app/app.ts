import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Header } from './header';
import { Hero } from './hero';
import { Experience } from './experience';
import { Projects } from './projects';
import { Packages } from './packages';
import { Skills } from './skills';
import { Contact } from './contact';
import { Footer } from './footer';
import { MobileNav } from './mobile-nav';
import { Theme } from './theme';

@Component({
  selector: 'app-root',
  imports: [
    Header,
    Hero,
    Experience,
    Projects,
    Packages,
    Skills,
    Contact,
    Footer,
    MobileNav,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-screen bg-[#fafafb] dark:bg-[#09090b] text-zinc-950 dark:text-zinc-100 flex flex-col font-sans selection:bg-blue-600/15 dark:selection:bg-sky-500/25 relative antialiased">
      <!-- Subtle top atmospheric wash -->
      <div class="fixed top-0 left-0 right-0 h-[520px] canvas-wash pointer-events-none z-0"></div>

      <!-- Main Layout -->
      <div class="relative z-10 flex flex-col min-h-screen">
        <app-header></app-header>
        <main class="flex-1">
          <app-hero></app-hero>
          <app-experience></app-experience>
          <app-projects></app-projects>
          <app-packages></app-packages>
          <app-skills></app-skills>
          <app-contact></app-contact>
        </main>
        <app-footer></app-footer>
        <app-mobile-nav></app-mobile-nav>
      </div>
    </div>
  `,
})
export class App {
  readonly theme = inject(Theme);
}
