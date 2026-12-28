import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Chips } from './chips';
import { CURRENT_JOB, EARLIER_JOBS, GMO } from './portfolio-data';
import { ProjectEntry } from './project-entry';
import { Translation } from './translation';

@Component({
  selector: 'app-experience',
  imports: [Chips, ProjectEntry],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="experience">
      <h2>{{ t({ vi: 'Kinh nghiệm', en: 'Experience' }) }}</h2>

      <article class="entry" [id]="now.id">
        <p class="when">{{ t(now.period) }}</p>
        <div>
          <h3>
            {{ now.company }} <span>{{ now.role }}</span>
          </h3>
          <ul class="points">
            @for (item of now.highlights; track $index) {
              <li>
                <b>{{ t(item.title) }}.</b> {{ t(item.body) }}
              </li>
            }
          </ul>
          <app-chips [items]="now.stack" />
        </div>
      </article>

      <article class="entry" [id]="gmo.id">
        <p class="when">{{ gmo.period }}</p>
        <div>
          <h3>
            {{ gmo.company }} <span>{{ gmo.role }}</span>
          </h3>
          <ul class="points">
            @for (point of gmo.points; track $index) {
              <li>{{ t(point) }}</li>
            }
          </ul>
        </div>
      </article>

      <div class="nested">
        @for (project of gmo.projects; track project.id) {
          <app-project-entry [project]="project" />
        }
        <details>
          <summary>
            {{
              t({ vi: 'Thêm 4 dự án tại GMO-Z.com', en: '4 more projects at GMO-Z.com' })
            }}
          </summary>
          @for (project of gmo.moreProjects; track project.id) {
            <app-project-entry [project]="project" />
          }
        </details>
      </div>

      @for (job of earlier; track job.id) {
        <app-project-entry [project]="job" />
      }
    </section>
  `,
})
export class Experience {
  readonly t = inject(Translation).t;
  readonly now = CURRENT_JOB;
  readonly gmo = GMO;
  readonly earlier = EARLIER_JOBS;
}
