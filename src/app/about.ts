import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { KEY_FIGURES, PROFILE } from './portfolio-data';
import { Translation } from './translation';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="about">
      <h2 class="visually-hidden">{{ t({ vi: 'Giới thiệu', en: 'About' }) }}</h2>
      <p class="lead">{{ t(profile.lead) }}</p>
      <p>{{ t(profile.summary) }}</p>
      <dl class="figures">
        @for (figure of figures; track $index) {
          <div>
            <dt>{{ t(figure.label) }}</dt>
            <dd>{{ t(figure.value) }}</dd>
          </div>
        }
      </dl>
    </section>
  `,
})
export class About {
  readonly t = inject(Translation).t;
  readonly profile = PROFILE;
  readonly figures = KEY_FIGURES;
}
