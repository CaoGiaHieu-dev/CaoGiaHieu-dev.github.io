import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Chips } from './chips';
import { EDUCATION, SKILLS } from './portfolio-data';
import { Translation } from './translation';

@Component({
  selector: 'app-skills',
  imports: [Chips],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="skills">
      <h2>{{ t({ vi: 'Kỹ năng và học vấn', en: 'Skills and education' }) }}</h2>
      <dl class="skills">
        @for (skill of skills; track $index) {
          <div>
            <dt>{{ t(skill.group) }}</dt>
            <dd><app-chips [items]="t(skill.items)" /></dd>
          </div>
        }
        <div>
          <dt>{{ t({ vi: 'Học vấn', en: 'Education' }) }}</dt>
          <dd>
            {{ t(education.degree) }}, {{ t(education.school) }}, {{ education.period }}
          </dd>
        </div>
      </dl>
    </section>
  `,
})
export class Skills {
  readonly t = inject(Translation).t;
  readonly skills = SKILLS;
  readonly education = EDUCATION;
}
