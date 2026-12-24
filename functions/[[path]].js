export async function onRequest(context) {
  const url = new URL(context.request.url);
  const targetUrl = "https://push.scripting.fun" + url.pathname + url.search;
  const headers = new Headers(context.request.headers);
  headers.set("Host", "push.scripting.fun");
  return fetch(targetUrl, {
    method: context.request.method,
    headers,
    body:
      context.request.method === "GET" || context.request.method === "HEAD"
        ? undefined
        : context.request.body,
  });
}
