import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Localized, Translation } from './translation';

const TOKENS = [
  { symbol: 'USDT', chain: 'TRON', color: '#1cdac5' },
  { symbol: 'TBUSD', chain: 'TBChain', color: '#fff275' },
  { symbol: 'ETH', chain: 'Ethereum', color: '#b8a6ff' },
  { symbol: 'TRX', chain: 'TRON', color: '#ff8a80' },
  { symbol: 'BNB', chain: 'BNB Chain', color: '#ffc875' },
  { symbol: 'USDT', chain: 'Ethereum', color: '#1cdac5' },
];

/** Seconds each phone needs for a full load, from the CV: >10s before, ~3s after. */
const BEFORE = 10.4;
const AFTER = 3;

/**
 * Hero picture: the CV's wallet-loading result replayed in real time on two phones.
 * It illustrates the durations only; it is not a recording of the actual app.
 */
@Component({
  selector: 'app-wallet-race',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <figure class="race">
      <figcaption>
        {{
          t({
            vi: 'Tải dữ liệu ví tại NextSoft, mô phỏng đúng thời gian',
            en: 'Loading wallet data at NextSoft, simulated in real time',
          })
        }}
        <button type="button" (click)="play()" [disabled]="running()">
          {{ t({ vi: 'Chạy lại', en: 'Replay' }) }}
        </button>
      </figcaption>
      <div class="phones">
        @for (phone of phones(); track phone.key) {
          <div [class]="'lane ' + phone.key">
            <p>
              {{ t(phone.label) }}<b>{{ phone.time }}</b>
            </p>
            <div class="phone" aria-hidden="true">
              <div class="screen">
                <i class="island"></i>
                <div class="wallet-top">
                  <span>{{ t({ vi: 'Tổng tài sản', en: 'Total balance' }) }}</span>
                  @if (phone.shown > 0) {
                    <strong>••••••</strong>
                  } @else {
                    <s class="bone wide"></s>
                  }
                  <div class="wallet-actions">
                    @for (action of actions; track action.d) {
                      <span>
                        <svg viewBox="0 0 24 24"><path [attr.d]="action.d" /></svg>
                        {{ t(action.label) }}
                      </span>
                    }
                  </div>
                </div>
                <ul>
                  @for (token of tokens; track $index) {
                    <li>
                      @if ($index < phone.shown) {
                        <i class="coin" [style.background]="token.color">{{ token.symbol[0] }}</i>
                        <span>{{ token.symbol }}<small>{{ token.chain }}</small></span>
                        <em>••••</em>
                      } @else {
                        <s class="bone dot"></s><s class="bone"></s>
                      }
                    </li>
                  }
                </ul>
              </div>
            </div>
          </div>
        }
      </div>
    </figure>
  `,
})
export class WalletRace {
  private readonly i18n = inject(Translation);
  readonly t = this.i18n.t;
  readonly tokens = TOKENS;
  readonly actions: { label: Localized; d: string }[] = [
    { label: { vi: 'Nhận', en: 'Receive' }, d: 'M12 4v13M6 11l6 6 6-6M5 21h14' },
    { label: { vi: 'Gửi', en: 'Send' }, d: 'M12 20V7M6 13l6-6 6 6M5 3h14' },
    { label: { vi: 'Quét QR', en: 'Scan QR' }, d: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5M8 12h8' },
  ];

  /** Starts on a meaningful frame, so the picture also works without the animation. */
  private readonly elapsed = signal(AFTER);
  readonly running = signal(false);
  private frame = 0;

  readonly phones = computed(() => {
    const now = this.elapsed();
    return [
      this.phone('before', { vi: 'Trước', en: 'Before' }, BEFORE, '>10', now),
      this.phone('after', { vi: 'Sau', en: 'After' }, AFTER, '~3', now),
    ];
  });

  constructor() {
    inject(DestroyRef).onDestroy(() => cancelAnimationFrame(this.frame));
    afterNextRender(() => {
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) this.play();
    });
  }

  play(): void {
    cancelAnimationFrame(this.frame);
    this.running.set(true);
    const start = performance.now();
    const tick = (now: number) => {
      const seconds = Math.max(0, (now - start) / 1000);
      // Tenths are all the display shows, so equal values cause no re-render.
      this.elapsed.set(Math.min(BEFORE, Math.floor(seconds * 10) / 10));
      if (seconds < BEFORE) this.frame = requestAnimationFrame(tick);
      else this.running.set(false);
    };
    this.frame = requestAnimationFrame(tick);
  }

  private phone(key: string, label: Localized, total: number, result: string, now: number) {
    const done = now >= total;
    // The stopwatch only shows while it runs; at rest each phone shows the CV's figure.
    const seconds = done || !this.running() ? result : now.toFixed(1);
    const vi = this.i18n.lang() === 'vi';
    return {
      key,
      label,
      shown: done ? TOKENS.length : Math.floor((now / total) * TOKENS.length),
      time: vi ? `${seconds.replace('.', ',')} giây` : `${seconds}s`,
    };
  }
}
