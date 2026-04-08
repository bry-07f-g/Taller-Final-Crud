import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import aprendizRoutes from './routes/aprendiz.routes.js';

const app = express();

// ✅ CORS para local + Vercel
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://taller-final-gamma.vercel.app'
  ]
}));

app.use(morgan('dev'));
app.use(express.json());

// rutas
app.use('/api/aprendices', aprendizRoutes);

// health check
app.get('/health', (req, res) => {
  res.json({ ok: true, service: 'aprendices.api' });
});

export default app;