import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { EDUCATION, SKILLS } from './portfolio-data';
import { Translation } from './translation';

@Component({
  selector: 'app-skills',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="skills band" id="skills">
      <h2>{{ t({ vi: 'Kỹ năng và học vấn', en: 'Skills and education' }) }}</h2>
      <dl>
        @for (skill of skills; track $index) {
          <div>
            <dt>{{ t(skill.group) }}</dt>
            <dd>{{ skill.items }}</dd>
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
