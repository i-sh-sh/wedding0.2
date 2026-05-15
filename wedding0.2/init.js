import { getPool } from './_db.js';

export default async function handler(req, res) {
  const pool = getPool();
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS guests (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        phone TEXT NOT NULL UNIQUE,
        status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'coming', 'not-coming')),
        guest_count INTEGER DEFAULT 0,
        notes TEXT DEFAULT '',
        side TEXT DEFAULT '',
        submitted_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS wedding_settings (
        id INTEGER PRIMARY KEY DEFAULT 1,
        bride_name TEXT DEFAULT 'נעה',
        groom_name TEXT DEFAULT 'ישראל',
        wedding_date DATE DEFAULT '2026-08-31',
        reception_time TEXT DEFAULT '18:30',
        chuppah_time TEXT DEFAULT '20:30',
        venue_name TEXT DEFAULT 'אטורה - בית אירועים',
        venue_address TEXT DEFAULT 'פארק מיני ישראל, לטרון',
        venue_lat NUMERIC DEFAULT 31.8389,
        venue_lng NUMERIC DEFAULT 34.9789,
        rsvp_deadline DATE DEFAULT '2026-08-16',
        directions_car TEXT DEFAULT 'מכביש 1: ירידה בצומת לטרון לכיוון אתר השריון, ברמזור ימינה, אחרי 1 ק׳׳מ שמאלה לפארק. חניה חינם',
        directions_transit TEXT DEFAULT 'מכביש 6: ירידה במחלף דניאל, כביש 1 לכיוון ירושלים, ירידה במחלף לטרון',
        directions_shuttle TEXT DEFAULT 'הסעות מרוכזות - פרטים יישלחו בהמשך',
        CONSTRAINT single_row CHECK (id = 1)
      );

      INSERT INTO wedding_settings (id) VALUES (1) ON CONFLICT (id) DO NOTHING;
    `);
    res.status(200).json({ ok: true, message: 'Tables ready' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: err.message });
  }
}
