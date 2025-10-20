// k6 HTTP Smoke Test
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = { vus: 10, duration: '1m' };
const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

export default function () {
  const res1 = http.get(`${BASE_URL}/`);
  check(res1, { 'home 200': (r) => r.status === 200 });

  const res2 = http.get(`${BASE_URL}/api/read/feed?communityId=alpha`);
  check(res2, { 'feed 200': (r) => r.status === 200 });

  const res3 = http.get(`${BASE_URL}/leaderboard/alpha`);
  check(res3, { 'leaderboard 200': (r) => r.status === 200 });

  sleep(1);
}
