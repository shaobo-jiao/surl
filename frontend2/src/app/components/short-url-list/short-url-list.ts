import { Component, signal } from '@angular/core';
import { ShortUrl } from '../../models/short-url';
import { ShortUrlCard } from '../short-url-card/short-url-card';

@Component({
  selector: 'app-short-url-list',
  imports: [ShortUrlCard],
  styleUrl: './short-url-list.css',
  templateUrl: './short-url-list.html',
})
export class ShortUrlList {
  protected readonly shortUrls = signal<ShortUrl[]>([
    {
      id: '42',
      code: 'ng-demo',
      absoluteUrl: 'https://surl.example/ng-demo',
      originalUrl: 'https://angular.dev/guide/components',
      expiresAt: new Date('2027-06-30T12:00:00Z'),
      clickCount: 1284,
    },
    {
      id: '43',
      code: 'angular',
      absoluteUrl: 'https://surl.example/angular',
      originalUrl: 'https://angular.dev',
      expiresAt: null,
      clickCount: 86,
    },
    {
      id: '44',
      code: 'surl',
      absoluteUrl: 'https://surl.example/surl',
      originalUrl: 'https://github.com/shaobo-jiao/surl',
      expiresAt: new Date('2027-03-15T09:30:00Z'),
      clickCount: 57,
    },
  ]);

  protected deleteShortUrl(shortUrl: ShortUrl): void {
    this.shortUrls.update((shortUrls) =>
      shortUrls.filter((item) => item.id !== shortUrl.id),
    );
  }
}
