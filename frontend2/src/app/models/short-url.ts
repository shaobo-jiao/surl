export interface ShortUrl {
  id: string;
  code: string;
  absoluteUrl: string;
  originalUrl: string;
  expiresAt: Date | null;
  clickCount: number;
}
