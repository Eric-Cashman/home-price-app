import { Router, Request, Response } from 'express';
import db from '../db';

const router = Router();

// GET /api/neighborhoods?cityId=1
router.get('/', (req: Request, res: Response) => {
  const cityId = req.query.cityId;
  if (!cityId) {
    res.status(400).json({ error: 'cityId is required' });
    return;
  }
  const rows = db.prepare(`SELECT * FROM neighborhoods WHERE city_id = ? ORDER BY name`).all(cityId);
  res.json(rows);
});

export default router;
