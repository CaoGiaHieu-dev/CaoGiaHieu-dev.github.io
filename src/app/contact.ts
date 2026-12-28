import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PROFILE } from './portfolio-data';
import { Translation } from './translation';

@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer id="contact">
      <h2>{{ t({ vi: 'Liên hệ', en: 'Contact' }) }}</h2>
      <a class="email" [href]="'mailto:' + profile.email">{{ profile.email }}</a>
      <p class="links">
        <a [href]="profile.cv" target="_blank" rel="noopener">CV (PDF)</a>
        <a [href]="profile.github" target="_blank" rel="noopener">GitHub</a>
        <a [href]="profile.facebook" target="_blank" rel="noopener">Facebook</a>
      </p>
    </footer>
  `,
})
export class Contact {
  readonly t = inject(Translation).t;
  readonly profile = PROFILE;
}
