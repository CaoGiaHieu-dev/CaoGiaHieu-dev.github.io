import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CURRENT_JOB, EARLIER_JOBS, GMO } from './portfolio-data';
import { ProjectEntry } from './project-entry';
import { Timeline } from './timeline';
import { Translation } from './translation';

@Component({
  selector: 'app-experience',
  imports: [ProjectEntry, Timeline],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div id="experience">
      <section class="now band" [id]="now.id">
        <header>
          <h2>{{ t(now.heading) }}</h2>
          <p>
            <strong>{{ now.role }}, {{ now.company }}</strong
            ><br />{{ t(now.period) }}
          </p>
          <p class="stack">{{ now.stack }}</p>
        </header>
        <dl>
          @for (item of now.highlights; track $index) {
            <div>
              <dt>{{ t(item.title) }}</dt>
              <dd>{{ t(item.body) }}</dd>
            </div>
          }
        </dl>
      </section>

      <app-timeline />

      <section class="band" [id]="gmo.id">
        <header class="split">
          <div>
            <h2>
              {{ t({ vi: 'Gần 5 năm tại', en: 'Nearly 5 years at' }) }}
              <span class="nowrap">GMO-Z.com</span> RUNSYSTEM
            </h2>
            <p>
              <strong>{{ gmo.role }}</strong
              ><br />{{ gmo.period }}
            </p>
          </div>
          <ul class="points">
            @for (point of gmo.points; track $index) {
              <li>{{ t(point) }}</li>
            }
          </ul>
        </header>
        @for (project of gmo.projects; track project.id) {
          <app-project-entry [project]="project" />
        }

        <h3 class="sub">{{ t({ vi: 'Trước đó', en: 'Before that' }) }}</h3>
        @for (job of earlier; track job.id) {
          <app-project-entry [project]="job" />
        }
      </section>
    </div>
  `,
})
export class Experience {
  readonly t = inject(Translation).t;
  readonly now = CURRENT_JOB;
  readonly gmo = GMO;
  readonly earlier = EARLIER_JOBS;
}
