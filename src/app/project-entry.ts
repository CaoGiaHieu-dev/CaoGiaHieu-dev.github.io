import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { ClientProject } from './portfolio-data';
import { Translation } from './translation';

/** One project or job from the CV: name and dates on the left, what was done on the right. */
@Component({
  selector: 'app-project-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let p = project();
    <article class="entry" [id]="p.id">
      <div>
        <h3>{{ t(p.name) }}</h3>
        @if (p.tag; as tag) {
          <p>{{ t(tag) }}</p>
        }
        <p class="muted">{{ t(p.period) }}</p>
      </div>
      <div>
        <ul class="points">
          @for (point of p.points; track $index) {
            <li>{{ t(point) }}</li>
          }
        </ul>
        <p class="stack">{{ p.stack }}</p>
      </div>
    </article>
  `,
})
export class ProjectEntry {
  readonly t = inject(Translation).t;
  readonly project = input.required<ClientProject>();
}
