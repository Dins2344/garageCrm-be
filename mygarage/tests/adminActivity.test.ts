import { describe, expect, it } from 'vitest';
import { useMyGarageDb, testDb } from './harness';
import { syncRecords, users, sharedGarages, garageMembers } from '../config/schema';
import { getMyGarageStats } from '../usecases/adminStatsUsecase';

useMyGarageDb();

const MIN = 60_000;
const DAY = 24 * 60 * MIN;
// Noon in India, yesterday: minutes either side stay on one India day, and always in the past.
const NOON = Math.floor(Date.now() / DAY) * DAY - DAY + 6.5 * 60 * MIN;
let n = 0;
/** A UUID v7 made at that moment, like the app's own record ids. */
const idAt = (ms: number) => {
  const hex = ms.toString(16).padStart(12, '0');
  return `${hex.slice(0, 8)}-${hex.slice(8)}-7000-8000-${(++n).toString(16).padStart(12, '0')}`;
};

const people = async (...ids: string[]) => {
  await testDb.insert(users).values(ids.map((id) => ({ id, googleSub: id, email: `${id}@x.y`, name: id.toUpperCase(), wrappedKey: 'k', createdAt: new Date(NOON - 400 * DAY) })));
};
type Rec = { by: string; tbl: string; made: number; at?: number; deleted?: boolean; scope?: string; id?: string };
const save = async (...recs: Rec[]) => {
  await testDb.insert(syncRecords).values(recs.map(({ by, tbl, made, at = made, deleted, scope = `u:${by}`, id = idAt(made) }) =>
    ({ scope, writerId: by, tbl, id, updatedAt: at, deletedAt: deleted ? at : null, payload: 'x' })));
};
const stats = async () => {
  const s = await getMyGarageStats();
  if (!s.connected) throw new Error('not connected');
  return s;
};
/** "a added fuel_logs x1", without the sign-up lines. */
const lines = async () => (await stats()).activity.filter((l) => l.action !== 'joined').map((l) => `${l.email.split('@')[0]} ${l.action} ${l.tbl} x${l.count}`);

describe('MyGarage admin recent activity', () => {
  it('shows a fuel log once, without the expense and odometer change it caused', async () => {
    await people('a');
    await save(
      { by: 'a', tbl: 'vehicles', made: NOON - 60 * MIN, at: NOON + 80 },
      { by: 'a', tbl: 'fuel_logs', made: NOON },
      { by: 'a', tbl: 'expenses', made: NOON + 40 },
      { by: 'a', tbl: 'odometer_readings', made: NOON + 60 }
    );
    expect(await lines()).toEqual(['a added fuel_logs x1', 'a added vehicles x1']);
  });

  it('shows an edited service once when its expense is removed with it', async () => {
    await people('a');
    await save(
      { by: 'a', tbl: 'service_records', made: NOON - 9 * DAY, at: NOON },
      { by: 'a', tbl: 'expenses', made: NOON - 9 * DAY + 30, at: NOON + 30, deleted: true }
    );
    expect(await lines()).toEqual(['a edited service_records x1', 'a added service_records x1']);
  });

  it('shows a deleted vehicle once, without everything deleted with it', async () => {
    await people('a');
    const made = NOON - 500 * DAY;
    await save(...['fuel_logs', 'documents', 'expenses', 'vehicles', 'documents'].map((tbl, i) => ({ by: 'a', tbl, made: made + i * DAY, at: NOON + i * 20, deleted: true })));
    expect((await lines())[0]).toBe('a deleted vehicles x1');
    expect((await lines()).filter((l) => l.includes('deleted'))).toHaveLength(1);
  });

  it('a first vehicle is one line, not also the garage made for it', async () => {
    await people('a');
    await save({ by: 'a', tbl: 'garages', made: NOON }, { by: 'a', tbl: 'vehicles', made: NOON + 30 });
    expect(await lines()).toEqual(['a added vehicles x1']);
  });

  it('joins repeats by one person on one day, even with someone else in between', async () => {
    await people('a', 'b');
    await save(
      { by: 'a', tbl: 'fuel_logs', made: NOON - DAY },
      { by: 'a', tbl: 'fuel_logs', made: NOON },
      { by: 'b', tbl: 'documents', made: NOON + MIN },
      { by: 'a', tbl: 'fuel_logs', made: NOON + 2 * MIN },
      { by: 'a', tbl: 'fuel_logs', made: NOON + 3 * MIN }
    );
    expect(await lines()).toEqual(['a added fuel_logs x3', 'b added documents x1', 'a added fuel_logs x1']);
  });

  it('keeps two people saving at the same moment apart, and one large backup to one line', async () => {
    await people('a', 'b');
    await save(
      ...Array.from({ length: 40 }, (_, i) => ({ by: 'a', tbl: 'expenses', made: NOON + i * 10_000 })),
      { by: 'b', tbl: 'fuel_logs', made: NOON + 10 }
    );
    expect(await lines()).toEqual(['a added expenses x40', 'b added fuel_logs x1']);
  });

  it('leaves out a change dated in the future', async () => {
    await people('a');
    await save({ by: 'a', tbl: 'fuel_logs', made: Date.now() + DAY }, { by: 'a', tbl: 'documents', made: NOON });
    expect(await lines()).toEqual(['a added documents x1']);
  });

  it('calls a record whose id holds no time edited', async () => {
    await people('a');
    await save({ by: 'a', tbl: 'documents', made: NOON, id: 'not-a-uuid' });
    expect(await lines()).toEqual(['a edited documents x1']);
  });

  it('in a shared garage names who saved last, and does not guess who added it', async () => {
    await people('a', 'b');
    await testDb.insert(sharedGarages).values({ id: 'g1', ownerId: 'a', wrappedKey: 'k' });
    await save({ by: 'b', scope: 'g:g1', tbl: 'documents', made: NOON - DAY, at: NOON });
    expect(await lines()).toEqual(['b edited documents x1']);
  });

  it('includes sign-ups and returns the newest 10', async () => {
    await people('old');
    await testDb.insert(users).values({ id: 'new', googleSub: 'new', email: 'new@x.y', name: null, wrappedKey: 'k', createdAt: new Date(NOON + MIN) });
    await save(...Array.from({ length: 12 }, (_, i) => ({ by: 'old', tbl: i % 2 ? 'fuel_logs' : 'documents', made: NOON - i * MIN })));
    const { activity } = await stats();
    expect(activity).toHaveLength(10);
    expect(activity[0]).toEqual({ email: 'new@x.y', name: null, action: 'joined', tbl: null, count: 1, at: NOON + MIN });
    expect(activity[1]).toEqual({ email: 'old@x.y', name: 'OLD', action: 'added', tbl: 'documents', count: 1, at: NOON });
  });
});

describe('MyGarage admin steps', () => {
  it('counts people who reached each step', async () => {
    await people('none', 'car', 'doc', 'fuel', 'owner', 'editor', 'viewer');
    await testDb.insert(sharedGarages).values({ id: 'g1', ownerId: 'owner', wrappedKey: 'k' });
    await testDb.insert(garageMembers).values([
      { garageId: 'g1', userId: 'owner', role: 'owner' }, { garageId: 'g1', userId: 'editor', role: 'editor' }, { garageId: 'g1', userId: 'viewer', role: 'viewer' }]);
    const old = NOON - 60 * DAY;
    await save(
      { by: 'car', tbl: 'vehicles', made: old }, { by: 'car', tbl: 'vehicles', made: old },
      { by: 'doc', tbl: 'vehicles', made: old }, { by: 'doc', tbl: 'documents', made: old, at: NOON, deleted: true },
      { by: 'fuel', tbl: 'vehicles', made: old }, { by: 'fuel', tbl: 'fuel_logs', made: old }, { by: 'fuel', tbl: 'expenses', made: old },
      // The owner's vehicle, last saved by the editor's service entry: both reached the vehicle and log steps, only the editor is recent.
      { by: 'editor', scope: 'g:g1', tbl: 'vehicles', made: old, at: NOON }, { by: 'editor', scope: 'g:g1', tbl: 'service_records', made: NOON }
    );
    expect((await stats()).steps).toEqual({ signedUp: 7, backup: 6, vehicle: 5, document: 1, logged: 3, saved30: 2 });
  });

  it('is all zeros and an empty list on an empty database', async () => {
    const s = await stats();
    expect(s.steps).toEqual({ signedUp: 0, backup: 0, vehicle: 0, document: 0, logged: 0, saved30: 0 });
    expect(s.activity).toEqual([]);
  });
});
