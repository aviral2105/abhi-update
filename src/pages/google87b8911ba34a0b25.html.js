export function GET() {
  return new Response('google-site-verification: google87b8911ba34a0b25.html', {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}