export const runtime = 'nodejs'; // Simulate a write on serverless function

export async function POST(req: Request) {
  // In a real app, you'd validate and write to DB in a transaction.
  // Here we simulate minimal processing + a per-request jitter.
  const body = await req.json().catch(() => ({} as any));
  const start = Date.now();
  const jitter = Math.random() * 30; // 0–30ms to emulate a quick write
  await new Promise((r) => setTimeout(r, jitter));
  const took = Date.now() - start;
  return new Response(JSON.stringify({ ok: true, took, echo: body }), {
    headers: { "Content-Type": "application/json" },
    status: 201,
  });
}
