import { getPool } from './_db.js';

export default async function handler(req, res) {
  const pool = getPool();

  // GET all guests
  if (req.method === 'GET') {
    try {
      const { rows } = await pool.query('SELECT * FROM guests ORDER BY created_at DESC');
      res.status(200).json(rows);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }

  // POST - add or upsert a guest
  } else if (req.method === 'POST') {
    const g = req.body;
    try {
      await pool.query(`
        INSERT INTO guests (name, phone, status, guest_count, notes, side, submitted_at)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        ON CONFLICT (phone) DO UPDATE SET
          name = EXCLUDED.name,
          status = EXCLUDED.status,
          guest_count = EXCLUDED.guest_count,
          notes = EXCLUDED.notes,
          side = COALESCE(EXCLUDED.side, guests.side),
          submitted_at = EXCLUDED.submitted_at
      `, [
        g.name, g.phone, g.status || 'pending', g.guest_count || 0,
        g.notes || '', g.side || '', g.submitted_at || null
      ]);
      res.status(200).json({ ok: true });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }

  // PUT - bulk import guests
  } else if (req.method === 'PUT') {
    const guests = req.body;
    if (!Array.isArray(guests)) {
      return res.status(400).json({ error: 'Expected array of guests' });
    }
    try {
      let imported = 0;
      for (const g of guests) {
        if (!g.name || !g.phone) continue;
        await pool.query(`
          INSERT INTO guests (name, phone, status, guest_count, notes, side)
          VALUES ($1, $2, 'pending', 0, $3, $4)
          ON CONFLICT (phone) DO UPDATE SET
            name = EXCLUDED.name,
            notes = COALESCE(NULLIF(EXCLUDED.notes, ''), guests.notes),
            side = COALESCE(NULLIF(EXCLUDED.side, ''), guests.side)
        `, [g.name, g.phone, g.notes || '', g.side || '']);
        imported++;
      }
      res.status(200).json({ ok: true, imported });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }

  // DELETE - delete a guest by id
  } else if (req.method === 'DELETE') {
    const { id } = req.query;
    if (!id) return res.status(400).json({ error: 'Missing id' });
    try {
      await pool.query('DELETE FROM guests WHERE id = $1', [id]);
      res.status(200).json({ ok: true });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }

  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
