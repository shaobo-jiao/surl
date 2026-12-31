import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-nav-link',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <a
      [routerLink]="link()"
      routerLinkActive="font-semibold text-foreground"
      [routerLinkActiveOptions]="{ exact: exact() }"
      ariaCurrentWhenActive="page"
      class="inline-flex items-center rounded-md px-3 py-2 text-sm transition-colors hover:font-semibold hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      {{ label() }}
    </a>
  `,
  styles: `
    :host {
      display: inline-flex;
      font-weight: 500;
    }
  `,
})
export class NavLink {
  readonly label = input.required<string>();
  readonly link = input.required<string>();
  readonly exact = input(false);
}
