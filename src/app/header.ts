import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { PROFILE } from './portfolio-data';
import { Theme } from './theme';
import { Translation } from './translation';

const LINKS = [
  { id: 'experience', label: { vi: 'Kinh nghiệm', en: 'Experience' } },
  { id: 'projects', label: { vi: 'Dự án', en: 'Projects' } },
  { id: 'opensource', label: { vi: 'Mã nguồn mở', en: 'Open source' } },
  { id: 'skills', label: { vi: 'Kỹ năng', en: 'Skills' } },
  { id: 'contact', label: { vi: 'Liên hệ', en: 'Contact' } },
];

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip" href="#experience">{{ t({ vi: 'Tới nội dung', en: 'Skip to content' }) }}</a>
    <header class="bar">
      <a class="brand" href="#top">{{ profile.name }}</a>

      <nav [attr.aria-label]="t({ vi: 'Các mục', en: 'Sections' })">
        @for (link of links; track link.id) {
          <a
            [href]="'#' + link.id"
            [attr.aria-current]="active() === link.id ? 'location' : null"
            >{{ t(link.label) }}</a
          >
        }
      </nav>

      <div class="tools">
        <button
          type="button"
          (click)="i18n.toggle()"
          [attr.aria-label]="t({ vi: 'Switch to English', en: 'Chuyển sang tiếng Việt' })"
        >
          {{ t({ vi: 'EN', en: 'VI' }) }}
        </button>
        <button
          type="button"
          (click)="theme.toggle()"
          [attr.aria-label]="
            theme.isDark()
              ? t({ vi: 'Dùng giao diện sáng', en: 'Use light theme' })
              : t({ vi: 'Dùng giao diện tối', en: 'Use dark theme' })
          "
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            @if (theme.isDark()) {
              <circle cx="12" cy="12" r="4.5" fill="currentColor" />
              <path
                d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
            } @else {
              <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" fill="currentColor" />
            }
          </svg>
        </button>
      </div>
    </header>
  `,
})
export class Header {
  readonly i18n = inject(Translation);
  readonly t = this.i18n.t;
  readonly theme = inject(Theme);
  readonly profile = PROFILE;
  readonly links = LINKS;
  readonly active = signal<string | null>(null);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const spy = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) this.active.set(entry.target.id);
            else if (this.active() === entry.target.id) this.active.set(null);
          }
        },
        { rootMargin: '-30% 0px -69% 0px' },
      );
      for (const { id } of LINKS) {
        const section = document.getElementById(id);
        if (section) spy.observe(section);
      }
      destroyRef.onDestroy(() => spy.disconnect());
    });
  }
}
