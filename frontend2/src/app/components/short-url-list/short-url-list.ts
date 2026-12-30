import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ShortUrl } from '../../models/short-url';
import { ShortUrlService } from '../../services/short-url';
import { ShortUrlCard } from '../short-url-card/short-url-card';

@Component({
  selector: 'app-short-url-list',
  imports: [ShortUrlCard],
  styleUrl: './short-url-list.css',
  templateUrl: './short-url-list.html',
})
export class ShortUrlList {
  private readonly shortUrlService = inject(ShortUrlService);

  protected readonly shortUrls = rxResource({
    stream: () => this.shortUrlService.queryShortUrls(),
  });

  protected deleteShortUrl(shortUrl: ShortUrl): void {
    this.shortUrlService.deleteShortUrl(shortUrl.id).subscribe({
      next: () => this.shortUrls.reload(),
      error: (error) => console.error('Failed to delete short URL', error),
    });
  }
}
