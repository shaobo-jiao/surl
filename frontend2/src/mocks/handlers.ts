import { delay } from 'msw';
import { http, HttpResponse } from 'msw/http';
import { shortUrls } from './data/short-urls';
import { authHandlers } from './handlers/auth';

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 10;

function parsePositiveInteger(value: string | null, fallback: number): number {
  if (value === null) return fallback;

  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

export const handlers = [
  ...authHandlers,

  http.get('/api/short-urls/', async ({ request }) => {
    await delay(300);

    const url = new URL(request.url);
    const page = parsePositiveInteger(
      url.searchParams.get('page'), DEFAULT_PAGE);
    const pageSize = parsePositiveInteger(
      url.searchParams.get('pageSize'), DEFAULT_PAGE_SIZE,);
    const start = (page - 1) * pageSize;

    return HttpResponse.json({
      items: shortUrls.slice(start, start + pageSize),
      page,
      pageSize,
      totalCount: shortUrls.length,
      totalPages: Math.ceil(shortUrls.length / pageSize),
    });
  }),

  http.delete('/api/short-urls/:id', async ({ params }) => {
    await delay(300);

    const id = String(params['id']);
    const index = shortUrls.findIndex((shortUrl) => shortUrl.id === id);

    if (index === -1) {
      return HttpResponse.json(
        {
          title: 'Short URL not found',
          status: 404,
          detail: `No short URL exists with id '${id}'.`,
        },
        { status: 404 },
      );
    }

    shortUrls.splice(index, 1);
    return new HttpResponse(null, { status: 204 });
  }),
];
