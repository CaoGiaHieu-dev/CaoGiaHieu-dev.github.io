import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FREELANCE, GAME } from './portfolio-data';
import { ProjectEntry } from './project-entry';
import { Translation } from './translation';

@Component({
  selector: 'app-projects',
  imports: [ProjectEntry],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="projects">
      <h2>{{ t({ vi: 'Dự án cá nhân và freelance', en: 'Personal and freelance projects' }) }}</h2>
      <a class="feature" [id]="game.id" [href]="game.url" target="_blank" rel="noopener">
        <img
          [src]="game.image"
          width="1600"
          height="950"
          loading="lazy"
          [alt]="t(game.imageAlt)"
        />
        <div>
          <h3>
            {{ game.name }} <span>{{ t(game.period) }}</span>
          </h3>
          <p>{{ t(game.body) }}</p>
          <p class="go">{{ game.host }} <i aria-hidden="true">↗</i></p>
        </div>
      </a>
      @for (project of freelance; track project.id) {
        <app-project-entry [project]="project" />
      }
    </section>
  `,
})
export class Projects {
  readonly t = inject(Translation).t;
  readonly game = GAME;
  readonly freelance = FREELANCE;
}
