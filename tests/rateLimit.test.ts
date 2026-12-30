import { describe, it, expect, vi, afterEach } from 'vitest';
import request from 'supertest';
import app from '../app';

// In production every request reaches Express from the nginx container, which
// appends the visitor's address to X-Forwarded-For. Counting the connection's
// own address put every garage in one bucket.
const from = (xff: string) => ({ 'X-Forwarded-For': xff });

describe('rate limits count each visitor separately', () => {
  afterEach(() => { vi.unstubAllEnvs(); });

  const remaining = async (xff: string) =>
    Number((await request(app).get('/api/health').set(from(xff))).headers['x-ratelimit-remaining']);

  it('one visitor does not use up the general allowance of another', async () => {
    const first = await remaining('203.0.113.10');
    expect(await remaining('203.0.113.10')).toBe(first - 1);
    expect(await remaining('203.0.113.11')).toBe(first);
  });

  it('a visitor cannot get a fresh allowance by sending their own X-Forwarded-For', async () => {
    const first = await remaining('1.1.1.1, 203.0.113.20');
    expect(await remaining('2.2.2.2, 203.0.113.20')).toBe(first - 1);
  });

  it('one visitor exhausting password resets does not block another', async () => {
    vi.stubEnv('NODE_ENV', 'development'); // the auth limiters are skipped under 'test'
    const reset = (ip: string) =>
      request(app).put('/api/auth/resetpassword/not-a-token').set(from(ip)).send({ password: 'password123' });

    for (let i = 0; i < 5; i++) expect((await reset('203.0.113.30')).status).toBe(400);
    expect((await reset('203.0.113.30')).status).toBe(429);
    expect((await reset('203.0.113.31')).status).toBe(400);
  });

  it('believes X-Forwarded-For only from a private address, so a direct connection cannot forge one', () => {
    const trusts = app.get('trust proxy fn') as (address: string, hop: number) => boolean;
    expect(trusts('::ffff:172.18.0.3', 0)).toBe(true); // the nginx container
    expect(trusts('203.0.113.40', 0)).toBe(false);
  });
});
