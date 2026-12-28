import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Comma-separated technologies as a list of chips; commas inside parentheses do not split. */
@Component({
  selector: 'app-chips',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul class="chips">
      @for (item of list(); track item) {
        <li>{{ item }}</li>
      }
    </ul>
  `,
})
export class Chips {
  readonly items = input.required<string>();
  readonly list = computed(() => this.items().split(/,\s*(?![^(]*\))/));
}
