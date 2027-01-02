// Adds the "improve the Hebrew" button to the home page.
export async function onRequest({ request, next }) {
  const response = await next();
  const { pathname } = new URL(request.url);
  if (pathname !== '/' || !response.headers.get('Content-Type')?.includes('text/html')) return response;
  const button = '<a class="button" href="/report" style="position:fixed;left:16px;bottom:16px;z-index:20">שיפור העברית</a>';
  return new HTMLRewriter().on('body', { element: body => { body.append(button, { html: true }); } }).transform(response);
}
