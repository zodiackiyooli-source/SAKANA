import * as SQLite from 'expo-sqlite';

let db: SQLite.SQLiteDatabase | null = null;

export async function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (!db) {
    db = await SQLite.openDatabaseAsync('noor_dhikr.db');
    await initTables(db);
  }
  return db;
}

async function initTables(database: SQLite.SQLiteDatabase) {
  await database.execAsync(`
    PRAGMA journal_mode = WAL;
    
    CREATE TABLE IF NOT EXISTS dhikr_progress (
      dhikr_id TEXT PRIMARY KEY,
      current_count INTEGER NOT NULL DEFAULT 0,
      target INTEGER NOT NULL DEFAULT 33,
      total_completed_sessions INTEGER NOT NULL DEFAULT 0,
      last_updated TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS dhikr_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      dhikr_id TEXT NOT NULL,
      count INTEGER NOT NULL,
      timestamp TEXT NOT NULL,
      date_str TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS favorites (
      dhikr_id TEXT PRIMARY KEY,
      added_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS user_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS custom_dhikr (
      id TEXT PRIMARY KEY,
      arabic TEXT NOT NULL,
      translation_so TEXT,
      translation_en TEXT,
      transliteration TEXT,
      default_target INTEGER NOT NULL DEFAULT 33,
      source TEXT,
      created_at TEXT NOT NULL
    );
  `);
}

// User Settings Storage
export async function getSetting(key: string, defaultValue: string): Promise<string> {
  try {
    const database = await getDatabase();
    const result = await database.getFirstAsync<{ value: string }>(
      'SELECT value FROM user_settings WHERE key = ?',
      [key]
    );
    return result ? result.value : defaultValue;
  } catch (e) {
    console.error('Error reading setting:', e);
    return defaultValue;
  }
}

export async function setSetting(key: string, value: string): Promise<void> {
  try {
    const database = await getDatabase();
    await database.runAsync(
      'INSERT OR REPLACE INTO user_settings (key, value) VALUES (?, ?)',
      [key, value]
    );
  } catch (e) {
    console.error('Error saving setting:', e);
  }
}

// Dhikr Current Count & Persistence
export async function getDhikrProgress(dhikrId: string, defaultTarget: number): Promise<{ count: number; target: number; completedSessions: number }> {
  try {
    const database = await getDatabase();
    const result = await database.getFirstAsync<{
      current_count: number;
      target: number;
      total_completed_sessions: number;
    }>('SELECT current_count, target, total_completed_sessions FROM dhikr_progress WHERE dhikr_id = ?', [dhikrId]);

    if (result) {
      return {
        count: result.current_count,
        target: result.target,
        completedSessions: result.total_completed_sessions,
      };
    }
    return { count: 0, target: defaultTarget, completedSessions: 0 };
  } catch (e) {
    console.error('Error fetching progress:', e);
    return { count: 0, target: defaultTarget, completedSessions: 0 };
  }
}

export async function saveDhikrProgress(
  dhikrId: string,
  count: number,
  target: number,
  completedSessions: number
): Promise<void> {
  try {
    const database = await getDatabase();
    const now = new Date().toISOString();
    await database.runAsync(
      `INSERT OR REPLACE INTO dhikr_progress (dhikr_id, current_count, target, total_completed_sessions, last_updated)
       VALUES (?, ?, ?, ?, ?)`,
      [dhikrId, count, target, completedSessions, now]
    );
  } catch (e) {
    console.error('Error saving dhikr progress:', e);
  }
}

// Dhikr History & Stats
export async function recordDhikrTap(dhikrId: string, amount: number = 1): Promise<void> {
  try {
    const database = await getDatabase();
    const now = new Date();
    const dateStr = now.toISOString().split('T')[0];
    await database.runAsync(
      'INSERT INTO dhikr_history (dhikr_id, count, timestamp, date_str) VALUES (?, ?, ?, ?)',
      [dhikrId, amount, now.toISOString(), dateStr]
    );
  } catch (e) {
    console.error('Error recording tap:', e);
  }
}

export async function getStats(): Promise<{
  totalCount: number;
  todayCount: number;
  weekCount: number;
  monthCount: number;
  completedSessionsTotal: number;
}> {
  try {
    const database = await getDatabase();
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    
    // 7 days ago
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();
    // 30 days ago
    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();

    const totalRow = await database.getFirstAsync<{ sum_c: number }>('SELECT COALESCE(SUM(count), 0) as sum_c FROM dhikr_history');
    const todayRow = await database.getFirstAsync<{ sum_c: number }>(
      'SELECT COALESCE(SUM(count), 0) as sum_c FROM dhikr_history WHERE date_str = ?',
      [todayStr]
    );
    const weekRow = await database.getFirstAsync<{ sum_c: number }>(
      'SELECT COALESCE(SUM(count), 0) as sum_c FROM dhikr_history WHERE timestamp >= ?',
      [weekAgo]
    );
    const monthRow = await database.getFirstAsync<{ sum_c: number }>(
      'SELECT COALESCE(SUM(count), 0) as sum_c FROM dhikr_history WHERE timestamp >= ?',
      [monthAgo]
    );
    const sessionsRow = await database.getFirstAsync<{ sum_s: number }>(
      'SELECT COALESCE(SUM(total_completed_sessions), 0) as sum_s FROM dhikr_progress'
    );

    return {
      totalCount: totalRow?.sum_c || 0,
      todayCount: todayRow?.sum_c || 0,
      weekCount: weekRow?.sum_c || 0,
      monthCount: monthRow?.sum_c || 0,
      completedSessionsTotal: sessionsRow?.sum_s || 0,
    };
  } catch (e) {
    console.error('Error getting stats:', e);
    return { totalCount: 0, todayCount: 0, weekCount: 0, monthCount: 0, completedSessionsTotal: 0 };
  }
}

export async function getRecentHistory(limit: number = 20): Promise<Array<{
  id: number;
  dhikr_id: string;
  count: number;
  timestamp: string;
}>> {
  try {
    const database = await getDatabase();
    return await database.getAllAsync<{
      id: number;
      dhikr_id: string;
      count: number;
      timestamp: string;
    }>('SELECT id, dhikr_id, count, timestamp FROM dhikr_history ORDER BY id DESC LIMIT ?', [limit]);
  } catch (e) {
    console.error('Error fetching history:', e);
    return [];
  }
}

// Favorites
export async function getFavorites(): Promise<string[]> {
  try {
    const database = await getDatabase();
    const rows = await database.getAllAsync<{ dhikr_id: string }>('SELECT dhikr_id FROM favorites');
    return rows.map((r) => r.dhikr_id);
  } catch (e) {
    console.error('Error fetching favorites:', e);
    return [];
  }
}

export async function toggleFavorite(dhikrId: string): Promise<boolean> {
  try {
    const database = await getDatabase();
    const exists = await database.getFirstAsync<{ dhikr_id: string }>(
      'SELECT dhikr_id FROM favorites WHERE dhikr_id = ?',
      [dhikrId]
    );
    if (exists) {
      await database.runAsync('DELETE FROM favorites WHERE dhikr_id = ?', [dhikrId]);
      return false;
    } else {
      await database.runAsync('INSERT INTO favorites (dhikr_id, added_at) VALUES (?, ?)', [
        dhikrId,
        new Date().toISOString(),
      ]);
      return true;
    }
  } catch (e) {
    console.error('Error toggling favorite:', e);
    return false;
  }
}

// Streak Data — last 30 days activity calendar + current streak
export async function getStreakData(): Promise<{
  currentStreak: number;
  longestStreak: number;
  last30Days: Array<{ dateStr: string; hasActivity: boolean }>;
}> {
  try {
    const database = await getDatabase();
    const today = new Date();

    // Build the last 30 day date strings
    const days: Array<{ dateStr: string; hasActivity: boolean }> = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      days.push({ dateStr: d.toISOString().split('T')[0], hasActivity: false });
    }

    // Fetch which days had activity
    const activeDays = await database.getAllAsync<{ date_str: string }>(
      `SELECT DISTINCT date_str FROM dhikr_history 
       WHERE date_str >= ? 
       ORDER BY date_str ASC`,
      [days[0].dateStr]
    );
    const activeSet = new Set(activeDays.map((r) => r.date_str));
    const result = days.map((d) => ({ ...d, hasActivity: activeSet.has(d.dateStr) }));

    // Calculate current streak (from today backwards)
    let currentStreak = 0;
    for (let i = result.length - 1; i >= 0; i--) {
      if (result[i].hasActivity) {
        currentStreak++;
      } else {
        break;
      }
    }

    // Calculate longest streak in the 30-day window
    let longestStreak = 0;
    let runningStreak = 0;
    for (const day of result) {
      if (day.hasActivity) {
        runningStreak++;
        if (runningStreak > longestStreak) longestStreak = runningStreak;
      } else {
        runningStreak = 0;
      }
    }

    return { currentStreak, longestStreak, last30Days: result };
  } catch (e) {
    console.error('Error fetching streak data:', e);
    return { currentStreak: 0, longestStreak: 0, last30Days: [] };
  }
}

// ================= CUSTOM DHIKR CRUD =================
export interface CustomDhikrItem {
  id: string;
  arabic: string;
  translationSo: string;
  translationEn: string;
  transliteration: string;
  defaultTarget: number;
  source: string;
  createdAt: string;
}

export async function getCustomDhikrList(): Promise<CustomDhikrItem[]> {
  try {
    const database = await getDatabase();
    const rows = await database.getAllAsync<{
      id: string;
      arabic: string;
      translation_so: string | null;
      translation_en: string | null;
      transliteration: string | null;
      default_target: number;
      source: string | null;
      created_at: string;
    }>('SELECT * FROM custom_dhikr ORDER BY created_at DESC');

    return rows.map((r) => ({
      id: r.id,
      arabic: r.arabic,
      translationSo: r.translation_so || '',
      translationEn: r.translation_en || '',
      transliteration: r.transliteration || '',
      defaultTarget: r.default_target || 33,
      source: r.source || '',
      createdAt: r.created_at,
    }));
  } catch (e) {
    console.error('Error fetching custom dhikr list:', e);
    return [];
  }
}

export async function getCustomDhikrById(id: string): Promise<CustomDhikrItem | null> {
  try {
    const database = await getDatabase();
    const r = await database.getFirstAsync<{
      id: string;
      arabic: string;
      translation_so: string | null;
      translation_en: string | null;
      transliteration: string | null;
      default_target: number;
      source: string | null;
      created_at: string;
    }>('SELECT * FROM custom_dhikr WHERE id = ?', [id]);

    if (!r) return null;
    return {
      id: r.id,
      arabic: r.arabic,
      translationSo: r.translation_so || '',
      translationEn: r.translation_en || '',
      transliteration: r.transliteration || '',
      defaultTarget: r.default_target || 33,
      source: r.source || '',
      createdAt: r.created_at,
    };
  } catch (e) {
    console.error('Error fetching custom dhikr by id:', e);
    return null;
  }
}

export async function createCustomDhikr(input: {
  arabic: string;
  translationSo?: string;
  translationEn?: string;
  transliteration?: string;
  defaultTarget: number;
  source?: string;
}): Promise<CustomDhikrItem> {
  const database = await getDatabase();
  const id = `custom_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const createdAt = new Date().toISOString();

  await database.runAsync(
    `INSERT INTO custom_dhikr (id, arabic, translation_so, translation_en, transliteration, default_target, source, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      input.arabic.trim(),
      (input.translationSo || '').trim(),
      (input.translationEn || '').trim(),
      (input.transliteration || '').trim(),
      input.defaultTarget || 33,
      (input.source || '').trim(),
      createdAt,
    ]
  );

  return {
    id,
    arabic: input.arabic.trim(),
    translationSo: (input.translationSo || '').trim(),
    translationEn: (input.translationEn || '').trim(),
    transliteration: (input.transliteration || '').trim(),
    defaultTarget: input.defaultTarget || 33,
    source: (input.source || '').trim(),
    createdAt,
  };
}

export async function updateCustomDhikr(
  id: string,
  input: {
    arabic: string;
    translationSo?: string;
    translationEn?: string;
    transliteration?: string;
    defaultTarget: number;
    source?: string;
  }
): Promise<void> {
  const database = await getDatabase();
  await database.runAsync(
    `UPDATE custom_dhikr
     SET arabic = ?, translation_so = ?, translation_en = ?, transliteration = ?, default_target = ?, source = ?
     WHERE id = ?`,
    [
      input.arabic.trim(),
      (input.translationSo || '').trim(),
      (input.translationEn || '').trim(),
      (input.transliteration || '').trim(),
      input.defaultTarget || 33,
      (input.source || '').trim(),
      id,
    ]
  );
}

export async function deleteCustomDhikr(id: string): Promise<void> {
  try {
    const database = await getDatabase();
    await database.runAsync('DELETE FROM custom_dhikr WHERE id = ?', [id]);
    await database.runAsync('DELETE FROM dhikr_progress WHERE dhikr_id = ?', [id]);
  } catch (e) {
    console.error('Error deleting custom dhikr:', e);
  }
}

// ================= APP VISIT STREAK =================
export async function recordAndGetAppStreak(): Promise<number> {
  try {
    const todayStr = new Date().toISOString().split('T')[0];
    const lastVisit = await getSetting('last_app_visit_date', '');
    const savedStreak = parseInt(await getSetting('app_visit_streak', '0'), 10) || 0;

    if (lastVisit === todayStr) {
      return Math.max(savedStreak, 1);
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    const newStreak = lastVisit === yesterdayStr ? savedStreak + 1 : 1;
    await setSetting('last_app_visit_date', todayStr);
    await setSetting('app_visit_streak', newStreak.toString());
    return newStreak;
  } catch {
    return 1;
  }
}

// Clear all data
export async function clearAllLocalData(): Promise<void> {
  try {
    const database = await getDatabase();
    await database.execAsync(`
      DELETE FROM dhikr_progress;
      DELETE FROM dhikr_history;
      DELETE FROM favorites;
    `);
  } catch (e) {
    console.error('Error clearing data:', e);
  }
}
