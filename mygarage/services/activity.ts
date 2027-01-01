export type Action = 'added' | 'edited' | 'deleted' | 'joined';
type Person = { userId: string; email: string; name: string | null };
export type RecordRow = Person & { scope: string; tbl: string; id: string; updatedAt: number; deleted: boolean };
export type SignUpRow = Person & { at: number };
export type ActivityLine = { email: string; name: string | null; action: Action; tbl: string | null; count: number; at: number };
type Event = Person & { scope: string; tbl: string | null; action: Action; at: number };

/** One save in the app changes several records within moments; changes closer than this are one action. */
const ONE_SAVE_MS = 5000;
/** What an action is called when it changed several records: the first match. A table alone means any change to it. */
const HEADLINES = ['garages deleted', 'vehicles deleted', 'vehicles added', 'garages added', 'documents', 'service_records', 'fuel_logs', 'expenses', 'vehicles edited', 'garages edited'];
const ACTIONS: Action[] = ['added', 'deleted', 'edited'];
/** Reminders, files, photos, odometer readings and persons are side effects or detail, so they are left out. */
export const ACTIVITY_TABLES = ['garages', 'vehicles', 'documents', 'service_records', 'fuel_logs', 'expenses'];

const rank = (e: Event): number =>
  HEADLINES.findIndex((h) => h === e.tbl || h === `${e.tbl} ${e.action}`) * ACTIONS.length + ACTIONS.indexOf(e.action);

/** Record ids are UUID v7 made on the phone, which start with the time of creation. */
const madeAt = (id: string): number | null => (/^[0-9a-f]{8}-[0-9a-f]{4}-7/i.test(id) ? parseInt(id.slice(0, 8) + id.slice(9, 13), 16) : null);

// India time, like the rest of the page.
const day = (ms: number): string => new Date(ms).toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });

/** What the server can tell from one record: its last change, and its creation when that was a separate moment. */
const eventsOf = ({ id, updatedAt, deleted, ...who }: RecordRow): Event[] => {
  const made = madeAt(id);
  const isNew = made !== null && updatedAt - made <= ONE_SAVE_MS;
  const last: Event = { ...who, action: deleted ? 'deleted' : isNew ? 'added' : 'edited', at: updatedAt };
  // Only the last writer is stored, so in a shared garage an earlier creation may be someone else's.
  return made === null || isNew || !who.scope.startsWith('u:') ? [last] : [last, { ...who, action: 'added', at: made }];
};

/** The newest `limit` things people did, newest first. */
export const recentActivity = (records: RecordRow[], signUps: SignUpRow[], limit: number): ActivityLine[] => {
  const events = [...records.flatMap(eventsOf), ...signUps.map((u): Event => ({ ...u, scope: '', tbl: null, action: 'joined' }))]
    .sort((a, b) => b.at - a.at);

  const actions: { headline: Event; at: number }[] = [];
  const open = new Map<string, { headline: Event; at: number; oldest: number }>(); // each person's latest action per scope
  for (const e of events) {
    const key = `${e.userId} ${e.scope}`;
    const current = open.get(key);
    if (current && current.oldest - e.at <= ONE_SAVE_MS) {
      current.oldest = e.at;
      if (rank(e) < rank(current.headline)) current.headline = e;
    } else {
      const next = { headline: e, at: e.at, oldest: e.at };
      open.set(key, next);
      actions.push(next);
    }
  }

  const lines: ActivityLine[] = [];
  const previous = new Map<string, ActivityLine>(); // each person's line before this one
  for (const { headline: { userId, email, name, action, tbl }, at } of actions) {
    const same = previous.get(userId);
    if (same && same.action === action && same.tbl === tbl && day(same.at) === day(at)) {
      same.count++;
      continue;
    }
    const line = { email, name, action, tbl, count: 1, at };
    previous.set(userId, line);
    lines.push(line);
  }
  return lines.slice(0, limit);
};
