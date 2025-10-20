export const runtime = 'edge'; // Edge = high concurrency, low latency

function makeItems(communityId: string, n = 20) {
  const now = Date.now();
  return Array.from({ length: n }).map((_, i) => ({
    id: `${communityId}-${now}-${i}`,
    title: `Post ${i} in ${communityId}`,
    createdAt: new Date(now - i * 1000).toISOString(),
  }));
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const communityId = url.searchParams.get('communityId') || 'alpha';

  // Simulate lightweight computation (e.g., cache lookup)
  const items = makeItems(communityId, 20);

  // Cache headers for Edge/CDN
  const headers = new Headers({
    "Content-Type": "application/json",
    "Cache-Control": "public, max-age=30, s-maxage=30, stale-while-revalidate=300",
  });

  return new Response(JSON.stringify({ communityId, items }), { headers, status: 200 });
}
