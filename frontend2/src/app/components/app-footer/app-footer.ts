import { Component } from '@angular/core';
import { LucideExternalLink } from '@lucide/angular';

@Component({
  selector: 'app-footer',
  imports: [LucideExternalLink],
  templateUrl: './app-footer.html',
})
export class AppFooter {
  protected readonly currentYear = new Date().getFullYear();
}
