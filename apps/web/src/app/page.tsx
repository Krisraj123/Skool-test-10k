import Link from "next/link";

export default function Page() {
  return (
    <main>
      <h1>Skool-like CCU Harness</h1>
      <p>Use this app to validate caching, edge reads, and basic write paths for 10k concurrent users.</p>
      <ul>
        <li><code>GET /api/read/feed?communityId=alpha</code> — Edge function, cache-friendly</li>
        <li><code>GET /leaderboard/alpha</code> — Edge route, HTML, cache-friendly</li>
        <li><code>POST /api/write/comment</code> — Node runtime, simulates a DB write</li>
        <li><code>POST /api/write/react</code> — Node runtime, simulates a reaction write</li>
      </ul>
      <p>
        Try a feed request:{" "}
        <Link href="/api/read/feed?communityId=alpha">/api/read/feed?communityId=alpha</Link>
      </p>
    </main>
  );
}
