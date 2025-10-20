export const runtime = 'edge';

export async function GET(_req: Request, { params }: { params: { community: string } }) {
  const community = params.community || 'alpha';
  const html = `<!doctype html>
<html><head>
<meta charset="utf-8" />
<title>Leaderboard ${community}</title>
<meta http-equiv="Cache-Control" content="public, max-age=60, s-maxage=60, stale-while-revalidate=300" />
</head>
<body>
<h1>Leaderboard – ${community}</h1>
<ol>
  <li>Alice — 120</li>
  <li>Bob — 110</li>
  <li>Carol — 90</li>
</ol>
</body>
</html>`;
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=60, s-maxage=60, stale-while-revalidate=300" },
    status: 200
  });
}
