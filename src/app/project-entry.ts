import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Chips } from './chips';
import { ClientProject } from './portfolio-data';
import { Translation } from './translation';

/** One project or job from the CV: dates on the left; name, work done and stack on the right. */
@Component({
  selector: 'app-project-entry',
  imports: [Chips],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let p = project();
    <article class="entry" [id]="p.id">
      <p class="when">{{ t(p.period) }}</p>
      <div>
        <h3>
          {{ t(p.name) }}
          @if (p.tag; as tag) {
            <span>{{ t(tag) }}</span>
          }
        </h3>
        <ul class="points">
          @for (point of p.points; track $index) {
            <li>{{ t(point) }}</li>
          }
        </ul>
        <app-chips [items]="p.stack" />
      </div>
    </article>
  `,
})
export class ProjectEntry {
  readonly t = inject(Translation).t;
  readonly project = input.required<ClientProject>();
}
