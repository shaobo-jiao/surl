import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { map, Observable } from 'rxjs';
import { API_BASE_URL } from '../config/api-base-url';
import { PagedResult } from '../models/paged-result';
import { ShortUrl } from '../models/short-url';
import { ShortUrlResponse } from '../models/short-url-response';

@Service()
export class ShortUrlService {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = inject(API_BASE_URL).replace(/\/$/, '');

  queryShortUrls(): Observable<PagedResult<ShortUrl>> {
    return this.http
      .get<PagedResult<ShortUrlResponse>>(`${this.apiBaseUrl}/short-urls/`)
      .pipe(map((page) => this.toShortUrlPage(page)));
  }

  deleteShortUrl(id: string): Observable<void> {
    return this.http.delete<void>(
      `${this.apiBaseUrl}/short-urls/${encodeURIComponent(id)}`,
    );
  }

  private toShortUrlPage(page: PagedResult<ShortUrlResponse>): PagedResult<ShortUrl> {
    return {
      ...page,
      items: page.items.map((shortUrl) => this.toShortUrl(shortUrl)),
    };
  }

  private toShortUrl(response: ShortUrlResponse): ShortUrl {
    return {
      id: response.id,
      shortUrlCode: response.shortUrlCode,
      absoluteUrl: new URL(response.shortUrlCode, window.location.origin).toString(),
      originalUrl: response.originalUrl,
      expiresAt: response.expiresAt ? new Date(response.expiresAt) : null,
      clickCount: response.clickCount,
    };
  }
}
