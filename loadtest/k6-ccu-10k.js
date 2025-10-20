// k6 "10k concurrent users" approximation via arrival rate (~2k RPS reads + 100 RPS writes)
import http from 'k6/http';
import { check, sleep } from 'k6';
import { randomSeed, randomItem } from 'https://jslib.k6.io/k6-utils/1.4.0/index.js';

randomSeed(1);

export const options = {
  scenarios: {
    ramp_read_heavy: {
      executor: 'ramping-arrival-rate',
      startRate: 200,
      timeUnit: '1s',
      preAllocatedVUs: 500,
      maxVUs: 8000,
      stages: [
        { duration: '2m', target: 1000 },
        { duration: '3m', target: 1500 },
        { duration: '5m', target: 2000 }, // ~10k CCU if users make 1 req / 5s
        { duration: '3m', target: 0 },
      ],
      exec: 'readMix',
    },
    light_writes: {
      executor: 'ramping-arrival-rate',
      startRate: 10,
      timeUnit: '1s',
      preAllocatedVUs: 200,
      maxVUs: 2000,
      stages: [
        { duration: '2m', target: 50 },
        { duration: '3m', target: 80 },
        { duration: '5m', target: 100 },
        { duration: '3m', target: 0 },
      ],
      exec: 'writeMix',
    },
  },
  thresholds: {
    'http_req_failed{type:read}': ['rate<0.01'],
    'http_req_duration{type:read}': ['p(95)<200'],
    'http_req_duration{type:write}': ['p(95)<400'],
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';
const COMMUNITIES = (__ENV.COMMUNITIES || 'alpha,beta,gamma').split(',');

export function readMix() {
  const communityId = randomItem(COMMUNITIES);
  const res = http.get(`${BASE_URL}/api/read/feed?communityId=${communityId}`, { tags: { type: 'read' } });
  check(res, { 'feed 200': (r) => r.status === 200 });
  const lb = http.get(`${BASE_URL}/leaderboard/${communityId}`, { tags: { type: 'read' } });
  check(lb, { 'leaderboard 200': (r) => r.status === 200 });
  sleep(0.5);
}

export function writeMix() {
  const payload = JSON.stringify({ postId: 'TEST_POST', body: 'k6 comment ' + Math.random().toString(36).slice(2) });
  const res1 = http.post(`${BASE_URL}/api/write/comment`, payload, { headers: { 'Content-Type': 'application/json' }, tags: { type: 'write' } });
  check(res1, { 'comment 2xx': (r) => r.status >= 200 && r.status < 300 });

  const payload2 = JSON.stringify({ entityType: 'post', entityId: 'TEST_POST', emoji: '👍' });
  const res2 = http.post(`${BASE_URL}/api/write/react`, payload2, { headers: { 'Content-Type': 'application/json' }, tags: { type: 'write' } });
  check(res2, { 'react 2xx': (r) => r.status >= 200 && r.status < 300 });

  sleep(1);
}
