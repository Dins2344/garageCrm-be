import { JWT } from 'google-auth-library';
import { getMyGarageEnv } from '../config/env';
import { PACKAGE } from './play';

const URL = `https://playintegrity.googleapis.com/v1/${PACKAGE}:decodeIntegrityToken`;
const TIMEOUT_MS = 10_000;

/** The parts of Play Integrity's decoded verdict we read. */
export type IntegrityPayload = {
  requestDetails?: { requestPackageName?: string; requestHash?: string; timestampMillis?: string };
  appIntegrity?: { appRecognitionVerdict?: string };
  deviceIntegrity?: { deviceRecognitionVerdict?: string[] };
};

let client: { email: string; jwt: JWT } | null = null;

/** Google decodes the app's Standard integrity token. Throws on any failure; the caller decides what that means. */
export const decodeIntegrityToken = async (token: string): Promise<IntegrityPayload> => {
  const settings = getMyGarageEnv().play;
  if (!settings) throw new Error('Play settings are missing');
  if (client?.email !== settings.email) {
    // The same service account as purchases: it belongs to the Cloud project linked to the app in Play Console.
    client = { email: settings.email, jwt: new JWT({ email: settings.email, key: settings.key, scopes: ['https://www.googleapis.com/auth/playintegrity'], transporterOptions: { timeout: TIMEOUT_MS } }) };
  }
  const res = await client.jwt.request<{ tokenPayloadExternal?: IntegrityPayload }>({ url: URL, method: 'POST', data: { integrity_token: token } });
  return res.data.tokenPayloadExternal ?? {};
};
