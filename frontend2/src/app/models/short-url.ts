export interface ShortUrl {
  id: string;
  shortUrlCode: string;
  absoluteUrl: string;
  originalUrl: string;
  expiresAt: Date | null;
  clickCount: number;
}
