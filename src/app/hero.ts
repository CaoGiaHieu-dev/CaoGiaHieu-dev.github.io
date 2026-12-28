import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PROFILE } from './portfolio-data';
import { Translation } from './translation';
import { WalletRace } from './wallet-race';

@Component({
  selector: 'app-hero',
  imports: [WalletRace],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hero band" id="top">
      <div class="intro">
        <div class="who">
          <img
            src="assets/avatar.webp"
            width="88"
            height="88"
            [alt]="t({ vi: 'Ảnh chân dung ', en: 'Portrait of ' }) + profile.name"
          />
          <p>
            <strong>{{ profile.role }}</strong
            ><br />{{ t(profile.location) }}
          </p>
        </div>
        <h1>{{ profile.name }}</h1>
        <p class="lead">{{ t(profile.lead) }}</p>
        <p>{{ t(profile.summary) }}</p>
        <p class="actions">
          <a class="button" [href]="profile.cv" target="_blank" rel="noopener">{{
            t({ vi: 'Xem CV (PDF)', en: 'View CV (PDF)' })
          }}</a>
          <a [href]="'mailto:' + profile.email">{{ profile.email }}</a>
          <a [href]="profile.github" target="_blank" rel="noopener">GitHub</a>
        </p>
      </div>
      <app-wallet-race />
    </section>
  `,
})
export class Hero {
  readonly t = inject(Translation).t;
  readonly profile = PROFILE;
}
