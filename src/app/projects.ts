import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FREELANCE, GAME } from './portfolio-data';
import { ProjectEntry } from './project-entry';
import { Translation } from './translation';

@Component({
  selector: 'app-projects',
  imports: [ProjectEntry],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div id="projects">
      <section class="game band" [id]="game.id">
        <a [href]="game.url" target="_blank" rel="noopener">
          <img
            [src]="game.image"
            width="1600"
            height="950"
            loading="lazy"
            [alt]="t(game.imageAlt)"
          />
        </a>
        <div>
          <h2>{{ game.name }}</h2>
          <p class="when">{{ t(game.period) }}</p>
          <p>{{ t(game.body) }}</p>
          <p>
            <a class="button" [href]="game.url" target="_blank" rel="noopener">{{
              t({ vi: 'Chơi tại ', en: 'Play at ' }) + game.host
            }}</a>
          </p>
        </div>
      </section>

      <section class="band">
        <header class="split">
          <h2>{{ t({ vi: 'Dự án freelance', en: 'Freelance projects' }) }}</h2>
          <p class="figure">
            <b>90%+</b>
            {{
              t({
                vi: 'code dùng chung giữa iOS, Android, Web và Desktop ở Sayyo',
                en: 'of the codebase shared across iOS, Android, Web and Desktop in Sayyo',
              })
            }}
          </p>
        </header>
        @for (project of freelance; track project.id) {
          <app-project-entry [project]="project" />
        }
      </section>
    </div>
  `,
})
export class Projects {
  readonly t = inject(Translation).t;
  readonly game = GAME;
  readonly freelance = FREELANCE;
}
