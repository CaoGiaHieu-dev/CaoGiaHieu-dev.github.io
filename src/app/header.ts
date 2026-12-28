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
  { id: 'about', label: { vi: 'Giới thiệu', en: 'About' } },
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
    <a class="skip" href="#about">{{ t({ vi: 'Tới nội dung', en: 'Skip to content' }) }}</a>
    <header class="side" id="top">
      <div class="identity">
        <img
          src="assets/avatar.webp"
          width="96"
          height="96"
          [alt]="t({ vi: 'Ảnh chân dung ', en: 'Portrait of ' }) + profile.name"
        />
        <h1>{{ profile.name }}</h1>
        <p class="role">{{ profile.role }}</p>
        <p class="place">{{ t(profile.location) }}</p>
        <p class="actions">
          <a class="button" [href]="profile.cv" target="_blank" rel="noopener">{{
            t({ vi: 'Xem CV (PDF)', en: 'View CV (PDF)' })
          }}</a>
          <a class="button quiet" [href]="'mailto:' + profile.email">Email</a>
          <a class="button quiet" [href]="profile.github" target="_blank" rel="noopener">GitHub</a>
        </p>
      </div>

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
        <div class="langs" role="group" [attr.aria-label]="t({ vi: 'Ngôn ngữ', en: 'Language' })">
          <button
            type="button"
            lang="vi"
            aria-label="Tiếng Việt"
            [attr.aria-pressed]="i18n.lang() === 'vi'"
            (click)="i18n.use('vi')"
          >
            VI
          </button>
          <button
            type="button"
            lang="en"
            aria-label="English"
            [attr.aria-pressed]="i18n.lang() === 'en'"
            (click)="i18n.use('en')"
          >
            EN
          </button>
        </div>
        <button
          type="button"
          (click)="theme.toggle()"
          [attr.aria-label]="
            theme.isDark()
              ? t({ vi: 'Dùng giao diện sáng', en: 'Use light theme' })
              : t({ vi: 'Dùng giao diện tối', en: 'Use dark theme' })
          "
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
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
  readonly active = signal<string>('about');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const update = () => this.active.set(this.currentSection());
      addEventListener('scroll', update, { passive: true });
      destroyRef.onDestroy(() => removeEventListener('scroll', update));
      update();
    });
  }

  /** The last section whose top has passed the upper third of the screen; the final one at the end. */
  private currentSection(): string {
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    if (atEnd && scrollY > 0) return LINKS[LINKS.length - 1].id;
    const passed = LINKS.filter(
      ({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < innerHeight / 3,
    );
    return passed.at(-1)?.id ?? LINKS[0].id;
  }
}
