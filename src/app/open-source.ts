import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MERGED_PRS, MONOREPO, PACKAGES } from './portfolio-data';
import { Translation } from './translation';

@Component({
  selector: 'app-open-source',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="oss band" id="opensource">
      <h2>
        {{
          t({
            vi: 'Tác giả package trên pub.dev, có PR trong repo Flutter của Google',
            en: "Package author on pub.dev, with PRs in Google's Flutter repository",
          })
        }}
      </h2>

      <div class="packages">
        @for (pkg of packages; track pkg.name) {
          <article>
            <h3>
              <a [href]="pkg.pub" target="_blank" rel="noopener">{{ pkg.name }}</a>
            </h3>
            <p class="score">
              <span><b>{{ pkg.points }}</b> pub points</span>
              @if (pkg.downloads) {
                <span
                  ><b>{{ pkg.downloads }}</b>
                  {{ t({ vi: 'lượt tải mỗi tháng', en: 'monthly downloads' }) }}</span
                >
              }
            </p>
            <p>{{ t(pkg.body) }}</p>
            <div class="install">
              <code>{{ pkg.install }}</code>
              <button type="button" (click)="copy(pkg.install)">
                {{
                  copied() === pkg.install
                    ? t({ vi: 'Đã chép', en: 'Copied' })
                    : t({ vi: 'Chép', en: 'Copy' })
                }}
              </button>
            </div>
            <p>
              <a [href]="pkg.github" target="_blank" rel="noopener">{{
                t({ vi: 'Mã nguồn trên GitHub', en: 'Source on GitHub' })
              }}</a>
            </p>
          </article>
        }
      </div>

      <div class="contributions">
        <article>
          <h3>
            <a [href]="monorepo.url" target="_blank" rel="noopener">{{ monorepo.name }}</a>
          </h3>
          <p>{{ t(monorepo.body) }}</p>
        </article>
        @for (pr of prs; track pr.repo) {
          <article>
            <h3>
              <a [href]="pr.url" target="_blank" rel="noopener">{{ pr.repo }}</a>
            </h3>
            <p>
              <b>{{ pr.count }}</b> {{ t(pr.body) }}
            </p>
          </article>
        }
      </div>
    </section>
  `,
})
export class OpenSource {
  readonly t = inject(Translation).t;
  readonly packages = PACKAGES;
  readonly monorepo = MONOREPO;
  readonly prs = MERGED_PRS;
  readonly copied = signal('');

  async copy(text: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return; // Clipboard blocked: the command stays selectable on the page.
    }
    this.copied.set(text);
    setTimeout(() => this.copied.set(''), 2000);
  }
}
