import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { map } from 'rxjs';
import { RedditPost, RedditResponse } from '../interfaces';

const REDDIT_URL = 'https://www.reddit.com/';
const MOCK_URL = '/assets/gifs/mock-reddit.json';

// Reddit responde 403 (sin cabeceras CORS) a las peticiones del navegador, así que las
// respondemos con public/assets/gifs/mock-reddit.json. Para usar la API real, quitá
// withInterceptors([redditMockInterceptor]) de app.config.ts.
export const redditMockInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith(REDDIT_URL)) {
    return next(req);
  }

  const { searchParams } = new URL(req.urlWithParams);
  const after = searchParams.get('after');
  const limit = Number(searchParams.get('limit')) || 25;

  return next(req.clone({ url: MOCK_URL })).pipe(
    map((event) => {
      if (!(event instanceof HttpResponse)) {
        return event;
      }

      const posts = (event.body as RedditResponse).data.children;
      return event.clone({ body: { data: { children: paginate(posts, after, limit) } } });
    }),
  );
};

// `after` es el `name` del último post recibido. Cuando el mock se acaba empieza otra
// "página" con los mismos posts, pero con `name` y `permalink` únicos ("t3_mock02-p1"),
// así el scroll infinito no termina ni genera claves duplicadas.
function paginate(posts: RedditPost[], after: string | null, limit: number): RedditPost[] {
  let start = 0;

  if (after) {
    const match = /^(.+?)(?:-p(\d+))?$/.exec(after);
    const index = posts.findIndex((post) => post.data.name === match?.[1]);

    if (index === -1) {
      return [];
    }

    start = Number(match?.[2] ?? 0) * posts.length + index + 1;
  }

  const page = Math.floor(start / posts.length);
  const offset = start % posts.length;

  return posts.slice(offset, offset + limit).map((post) =>
    page === 0
      ? post
      : {
          data: {
            ...post.data,
            name: `${post.data.name}-p${page}`,
            permalink: `${post.data.permalink}?page=${page}`,
            title: `${post.data.title} (pág. ${page + 1})`,
          },
        },
  );
}
