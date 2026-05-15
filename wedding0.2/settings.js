import { getPool } from './_db.js';

export default async function handler(req, res) {
  const pool = getPool();

  if (req.method === 'GET') {
    try {
      const { rows } = await pool.query('SELECT * FROM wedding_settings WHERE id = 1');
      res.status(200).json(rows[0] || {});
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  } else if (req.method === 'PUT') {
    const s = req.body;
    try {
      await pool.query(`
        UPDATE wedding_settings SET
          bride_name = $1, groom_name = $2, wedding_date = $3, rsvp_deadline = $4,
          reception_time = $5, chuppah_time = $6, venue_name = $7, venue_address = $8,
          venue_lat = $9, venue_lng = $10, directions_car = $11, directions_transit = $12,
          directions_shuttle = $13
        WHERE id = 1
      `, [
        s.bride_name, s.groom_name, s.wedding_date || null, s.rsvp_deadline || null,
        s.reception_time, s.chuppah_time, s.venue_name, s.venue_address,
        s.venue_lat || null, s.venue_lng || null, s.directions_car, s.directions_transit,
        s.directions_shuttle
      ]);
      res.status(200).json({ ok: true });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
