import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import request from 'supertest';
import { createHash } from 'node:crypto';
import app from '../../app';
import { authHeader } from '../../tests/helpers/factories';
import { useMyGarageDb, TEST_ENV } from './harness';
import { setMyGarageEnv, MyGarageEnv } from '../config/env';
import { decodeIntegrityToken, IntegrityPayload } from '../services/integrity';
import { integrityHash, judgeVerdict } from '../usecases/integrityUsecase';

vi.mock('../services/google', () => ({
  verifyGoogleIdToken: vi.fn(async (idToken: string) => ({ sub: idToken, email: `${idToken}@example.com`, name: idToken }))
}));
vi.mock('../services/integrity', () => ({ decodeIntegrityToken: vi.fn() }));

useMyGarageDb();

type Who = { accessToken: string; user: { id: string } };
const BASE = '/api/mygarage/v2';
const MIN = 60 * 1000;
const decode = vi.mocked(decodeIntegrityToken);
const sign = async (who: string): Promise<Who> => (await request(app).post('/api/mygarage/auth/google').send({ idToken: who })).body.data;
const codeOf = async (w: Who): Promise<string> => (await request(app).get(`${BASE}/referral`).set(authHeader(w.accessToken))).body.data.code;
const redeem = (w: Who, body: object) => request(app).post(`${BASE}/referral/redeem`).set(authHeader(w.accessToken)).send(body);
const mode = (integrity: MyGarageEnv['integrity'], extra: Partial<MyGarageEnv> = {}) => setMyGarageEnv({ ...TEST_ENV, integrity, ...extra });

const good = (hash: string, now = Date.now()): IntegrityPayload => ({
  requestDetails: { requestPackageName: 'com.dctechs.mygarage', requestHash: hash, timestampMillis: String(now) },
  appIntegrity: { appRecognitionVerdict: 'PLAY_RECOGNIZED' },
  deviceIntegrity: { deviceRecognitionVerdict: ['MEETS_DEVICE_INTEGRITY'] }
});

describe('judgeVerdict', () => {
  const now = Date.now();
  it('passes a good verdict', () => expect(judgeVerdict(good('h', now), 'h', now)).toBe('pass'));
  it('rejects another app or request', () => {
    expect(judgeVerdict({ ...good('h', now), requestDetails: { ...good('h', now).requestDetails, requestPackageName: 'com.other' } }, 'h', now)).toBe('wrong_request');
    expect(judgeVerdict(good('other', now), 'h', now)).toBe('wrong_request');
  });
  it('rejects a token older or newer than 10 minutes', () => {
    expect(judgeVerdict(good('h', now - 11 * MIN), 'h', now)).toBe('stale');
    expect(judgeVerdict(good('h', now + 11 * MIN), 'h', now)).toBe('stale');
  });
  it('rejects an app not from Play', () => {
    expect(judgeVerdict({ ...good('h', now), appIntegrity: { appRecognitionVerdict: 'UNRECOGNIZED_VERSION' } }, 'h', now)).toBe('app');
  });
  it('rejects a device that fails', () => {
    expect(judgeVerdict({ ...good('h', now), deviceIntegrity: { deviceRecognitionVerdict: [] } }, 'h', now)).toBe('device');
    expect(judgeVerdict({ ...good('h', now), deviceIntegrity: {} }, 'h', now)).toBe('device');
  });
});

it('integrityHash is the hex SHA-256 of redeem:<userId>:<code>', () => {
  expect(integrityHash('u1', 'MG-ABCDE')).toBe(createHash('sha256').update('redeem:u1:MG-ABCDE').digest('hex'));
});

describe('redeem with integrity', () => {
  let a: Who;
  let b: Who;
  let code: string;
  beforeEach(async () => {
    decode.mockReset();
    a = await sign('alice');
    b = await sign('bob');
    code = await codeOf(a);
  });
  afterEach(() => setMyGarageEnv(TEST_ENV));

  it('off: no token needed and Google is never asked', async () => {
    mode('off');
    expect((await redeem(b, { code, source: 'typed' })).body.data.result).toBe('pending');
    expect(decode).not.toHaveBeenCalled();
  });

  it('report: a failing verdict is logged, never blocks', async () => {
    mode('report');
    decode.mockResolvedValue({ ...good(integrityHash(b.user.id, code)), appIntegrity: { appRecognitionVerdict: 'UNEVALUATED' } });
    expect((await redeem(b, { code, source: 'typed', integrityToken: 'tok' })).body.data.result).toBe('pending');
    expect(decode).toHaveBeenCalledTimes(1);
  });

  it('enforce: no token is refused', async () => {
    mode('enforce');
    const res = await redeem(b, { code, source: 'typed' });
    expect(res.status).toBe(403);
    expect(res.body.message).toBe('Update MyGarage from Google Play to use invite codes.');
  });

  it('enforce: a failing verdict is refused', async () => {
    mode('enforce');
    decode.mockResolvedValue({ ...good(integrityHash(b.user.id, code)), deviceIntegrity: { deviceRecognitionVerdict: [] } });
    const res = await redeem(b, { code, source: 'typed', integrityToken: 'tok' });
    expect(res.status).toBe(403);
    expect(res.body.message).toBe('This phone could not be verified, so invite codes cannot be used on it.');
  });

  it('enforce: a passing verdict redeems', async () => {
    mode('enforce');
    decode.mockResolvedValue(good(integrityHash(b.user.id, code)));
    expect((await redeem(b, { code, source: 'typed', integrityToken: 'tok' })).body.data.result).toBe('pending');
    expect(decode).toHaveBeenCalledWith('tok');
  });

  it('enforce: decode failure is 503', async () => {
    mode('enforce');
    decode.mockRejectedValue(new Error('network'));
    const res = await redeem(b, { code, source: 'typed', integrityToken: 'tok' });
    expect(res.status).toBe(503);
    expect(res.body.message).toBe('Could not check this phone right now. Try again later.');
  });

  it('enforce without Play settings behaves like off', async () => {
    mode('enforce', { play: null });
    expect((await redeem(b, { code, source: 'typed' })).body.data.result).toBe('pending');
    expect(decode).not.toHaveBeenCalled();
  });
});
