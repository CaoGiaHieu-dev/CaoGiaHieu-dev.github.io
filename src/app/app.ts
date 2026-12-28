import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Header } from './header';
import { About } from './about';
import { Experience } from './experience';
import { Projects } from './projects';
import { OpenSource } from './open-source';
import { Skills } from './skills';
import { Contact } from './contact';

@Component({
  selector: 'app-root',
  imports: [Header, About, Experience, Projects, OpenSource, Skills, Contact],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-header />
    <main>
      <app-about />
      <app-experience />
      <app-projects />
      <app-open-source />
      <app-skills />
    </main>
    <app-contact />
  `,
})
export class App {}
