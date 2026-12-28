import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TIMELINE, TimelineRow } from './portfolio-data';
import { Translation } from './translation';

const month = ([year, m]: [number, number]) => year * 12 + m - 1;

const today = new Date();
const START = month([2021, 6]);
/** Exclusive end of the axis: the end of the current month. */
const END = month([today.getFullYear(), today.getMonth() + 1]) + 1;
const percent = (m: number) => ((m - START) / (END - START)) * 100;

/** Overlapping work since 06/2021, one bar per CV entry; each row links to its details. */
@Component({
  selector: 'app-timeline',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="timeline band">
      <h2>{{ t({ vi: 'Từ 06/2021 đến nay', en: 'June 2021 to today' }) }}</h2>
      <div class="chart">
        <div class="years" aria-hidden="true">
          @for (year of years; track year.label) {
            <span [style.left.%]="year.left">{{ year.label }}</span>
          }
        </div>
        @for (group of groups; track group.kind) {
          <h3>{{ t(group.label) }}</h3>
          <ul [class]="group.kind">
            @for (row of group.rows; track row.target) {
              <li>
                <a [href]="'#' + row.target">
                  <span>{{ t(row.name) }}</span>
                  <span class="track">
                    <i
                      [class.fuzzy]="row.fuzzyStart"
                      [style.left.%]="row.left"
                      [style.width.%]="row.width"
                    ></i>
                  </span>
                </a>
              </li>
            }
          </ul>
        }
      </div>
    </section>
  `,
})
export class Timeline {
  readonly t = inject(Translation).t;

  readonly years = Array.from({ length: today.getFullYear() - 2021 }, (_, i) => ({
    label: String(2022 + i),
    left: percent(month([2022 + i, 1])),
  }));

  readonly groups = [
    { kind: 'job', label: { vi: 'Công ty', en: 'Employers' } },
    { kind: 'client', label: { vi: 'Dự án tại GMO-Z.com', en: 'Projects at GMO-Z.com' } },
    { kind: 'freelance', label: { vi: 'Freelance và cá nhân', en: 'Freelance and personal' } },
  ].map((group) => ({
    ...group,
    rows: TIMELINE.filter((row) => row.kind === group.kind).map((row) => ({
      ...row,
      ...this.bar(row),
    })),
  }));

  private bar(row: TimelineRow) {
    const from = month(row.from);
    const end = row.to ? month(row.to) + 1 : END;
    return { left: percent(from), width: percent(end) - percent(from) };
  }
}
