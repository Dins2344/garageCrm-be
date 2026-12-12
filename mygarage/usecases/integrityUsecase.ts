import { createHash } from 'node:crypto';
import { getMyGarageEnv } from '../config/env';
import { decodeIntegrityToken, IntegrityPayload } from '../services/integrity';
import { PACKAGE } from '../services/play';
import { HttpError } from '../../utils/httpError';
import logger from '../../utils/logger';

const log = logger.child('MyGarageIntegrity');

const MAX_AGE_MS = 10 * 60 * 1000;
export const NO_TOKEN = 'Update MyGarage from Google Play to use invite codes.';
export const FAILED = 'This phone could not be verified, so invite codes cannot be used on it.';
export const UNAVAILABLE = 'Could not check this phone right now. Try again later.';

export type Verdict = 'pass' | 'wrong_request' | 'stale' | 'app' | 'device';

/** What the app hashes into its request: binds the token to this account and this code. */
export const integrityHash = (userId: string, code: string): string => createHash('sha256').update(`redeem:${userId}:${code}`).digest('hex');

export const judgeVerdict = (p: IntegrityPayload, expectedHash: string, now: number): Verdict => {
  const r = p.requestDetails;
  if (r?.requestPackageName !== PACKAGE || r.requestHash !== expectedHash) return 'wrong_request';
  const at = Number(r.timestampMillis);
  if (!Number.isFinite(at) || Math.abs(now - at) > MAX_AGE_MS) return 'stale';
  if (p.appIntegrity?.appRecognitionVerdict !== 'PLAY_RECOGNIZED') return 'app';
  if (!p.deviceIntegrity?.deviceRecognitionVerdict?.includes('MEETS_DEVICE_INTEGRITY')) return 'device';
  return 'pass';
};

/**
 * The invite-code redeem check, by MYGARAGE_INTEGRITY: off skips it, report logs the verdict and never blocks,
 * enforce refuses a missing token or a failed verdict (403) and a Google failure (503, not the person's fault).
 */
export const checkRedeemIntegrity = async ({ userId, code, token }: { userId: string; code: string; token: string | undefined }): Promise<void> => {
  const env = getMyGarageEnv();
  if (env.integrity === 'off' || !env.play) return;
  const enforce = env.integrity === 'enforce';
  if (!token) {
    log.info('Integrity checked', { userId, result: 'no_token' });
    if (enforce) throw new HttpError(NO_TOKEN, 403);
    return;
  }
  let result: Verdict;
  try {
    result = judgeVerdict(await decodeIntegrityToken(token), integrityHash(userId, code), Date.now());
  } catch (e) {
    log.warn('Integrity checked', { userId, result: 'decode_failed', errorName: (e as Error)?.name });
    if (enforce) throw new HttpError(UNAVAILABLE, 503);
    return;
  }
  log.info('Integrity checked', { userId, result });
  if (enforce && result !== 'pass') throw new HttpError(FAILED, 403);
};
