export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const code = url.pathname.split('/')[1];
    
    if (!code) {
      return new Response('Short URL Code is required', { status: 400 });
    }

    const longurl = await env.SHORT_URL_MAPPINGS.get(code, {type: 'text'});

    if (!longurl) {
      return new Response('Short URL not found', { status: 404 });
    }

    const target = new URL(longurl);

    return Response.redirect(target.toString(), 302);
  }
};