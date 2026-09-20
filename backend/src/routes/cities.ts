import { Router, Request, Response } from 'express';
import db from '../db';

const router = Router();

// GET /api/cities/search?q=Austin
router.get('/search', (req: Request, res: Response) => {
  const q = (req.query.q as string) || '';
  if (q.length < 2) {
    res.json([]);
    return;
  }
  const rows = db.prepare(`
    SELECT id, name, state, state_code
    FROM cities
    WHERE name LIKE ? OR state LIKE ? OR state_code LIKE ?
    ORDER BY name
    LIMIT 10
  `).all(`%${q}%`, `%${q}%`, `%${q}%`);
  res.json(rows);
});

// GET /api/cities/:id
router.get('/:id', (req: Request, res: Response) => {
  const city = db.prepare(`SELECT * FROM cities WHERE id = ?`).get(req.params.id);
  if (!city) {
    res.status(404).json({ error: 'City not found' });
    return;
  }
  res.json(city);
});

export default router;
