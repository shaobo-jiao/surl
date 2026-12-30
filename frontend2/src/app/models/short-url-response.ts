export interface ShortUrlResponse {
  id: string;
  shortUrlCode: string;
  originalUrl: string;
  expiresAt: string | null;
  clickCount: number;
  userId: number | null;
}
