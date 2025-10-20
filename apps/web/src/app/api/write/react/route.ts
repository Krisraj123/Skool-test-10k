export const runtime = 'nodejs';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({} as any));
  const jitter = Math.random() * 20;
  await new Promise((r) => setTimeout(r, jitter));
  return new Response(JSON.stringify({ ok: true, echo: body }), {
    headers: { "Content-Type": "application/json" },
    status: 201,
  });
}
