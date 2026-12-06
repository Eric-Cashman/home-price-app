import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import citiesRouter from './routes/cities';
import neighborhoodsRouter from './routes/neighborhoods';
import pricesRouter from './routes/prices';
import fredRouter from './routes/fred';

export const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/cities', citiesRouter);
app.use('/api/neighborhoods', neighborhoodsRouter);
app.use('/api/prices', pricesRouter);
app.use('/api/fred', fredRouter);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

if (!process.env.VITEST && process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`🏠 Housing API running on http://localhost:${PORT}`);
  });
}